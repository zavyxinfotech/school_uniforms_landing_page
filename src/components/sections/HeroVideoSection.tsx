import { useEffect, useRef, useState } from 'react';
import { Play, RotateCcw } from 'lucide-react';
import { Container } from '../ui/Container';
import { CapabilityStrip } from './hero/CapabilityStrip';

export function HeroVideoSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasEnded, setHasEnded] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleEnded = () => {
      video.pause();
      setIsPlaying(false);
      setHasEnded(true);
    };

    const handlePlay = () => {
      setIsPlaying(true);
      setAutoplayBlocked(false);
      setHasEnded(false);
    };

    const handlePause = () => {
      setIsPlaying(false);
    };

    video.addEventListener('ended', handleEnded);
    video.addEventListener('play', handlePlay);
    video.addEventListener('pause', handlePause);

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReducedMotion) {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          setAutoplayBlocked(true);
          setIsPlaying(false);
        });
      }
    }

    return () => {
      video.removeEventListener('ended', handleEnded);
      video.removeEventListener('play', handlePlay);
      video.removeEventListener('pause', handlePause);
    };
  }, []);

  const handleUserPlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (hasEnded) {
      video.currentTime = 0;
    }

    setHasEnded(false);
    setAutoplayBlocked(false);
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        setAutoplayBlocked(true);
      });
    }
  };

  const showOverlayButton = !isPlaying && (hasEnded || autoplayBlocked);

  return (
    <section
      id="hero-video"
      aria-label="TeesZone school uniforms showcase video"
      className="relative w-full overflow-hidden bg-[#091E4A]"
    >
      {/* Full-width video container preserving complete 16:9 composition with object-contain */}
      <div className="relative mx-auto aspect-video max-h-[82vh] w-full bg-[#091E4A]">
        <video
          ref={videoRef}
          src="/videos/teeszone-hero.mp4"
          poster="/images/hero-school-students.jpg"
          autoPlay
          muted
          playsInline
          loop={false}
          preload="metadata"
          className="h-full w-full object-contain"
        />

        {/* Subtle bottom vignette so overlaid service bar stays legible */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#061538]/45 to-transparent sm:h-32"
        />

        {/* Circular Play / Replay Button (shown on completion or if autoplay is blocked) */}
        {showOverlayButton && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-[#061538]/20">
            <button
              type="button"
              onClick={handleUserPlay}
              aria-label={hasEnded ? 'Replay showcase video' : 'Play showcase video'}
              className="group flex h-16 w-16 items-center justify-center rounded-full border border-white/40 bg-[#FFD51C] text-[#10234F] shadow-[0_12px_32px_rgba(6,21,56,0.45)] transition-all duration-200 hover:scale-105 hover:bg-[#FFE047] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#091E4A] sm:h-[72px] sm:w-[72px]"
            >
              {hasEnded ? (
                <RotateCcw className="h-7 w-7 stroke-[1.8]" aria-hidden="true" />
              ) : (
                <Play className="ml-0.5 h-7 w-7 fill-[#10234F] stroke-[#10234F]" aria-hidden="true" />
              )}
            </button>
          </div>
        )}

        {/* Overlaid 5-Item Service Capability Bar */}
        <div className="absolute inset-x-0 bottom-2.5 z-20 sm:bottom-4 lg:bottom-6">
          <Container>
            <CapabilityStrip />
          </Container>
        </div>
      </div>
    </section>
  );
}
