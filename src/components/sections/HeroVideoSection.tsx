import { useCallback, useEffect, useRef, useState } from 'react';
import { Play, RotateCcw } from 'lucide-react';
import { Container } from '../ui/Container';
import { CapabilityStrip } from './hero/CapabilityStrip';

type VideoPlaybackState = 'idle' | 'playing' | 'ended' | 'blocked' | 'error';

export function HeroVideoSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playbackState, setPlaybackState] = useState<VideoPlaybackState>('idle');

  const attemptPlay = useCallback(async (restart = false) => {
    const video = videoRef.current;
    if (!video) return;

    if (restart) {
      video.currentTime = 0;
    }

    try {
      await video.play();
      setPlaybackState('playing');
    } catch {
      setPlaybackState('blocked');
    }
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Ensure muted & non-looping before attempting initial autoplay
    video.muted = true;
    video.loop = false;

    const tryAutoplay = async () => {
      try {
        await video.play();
        setPlaybackState('playing');
      } catch {
        setPlaybackState('blocked');
      }
    };

    if (video.readyState >= 2) {
      void tryAutoplay();
    }
  }, []);

  const handleLoadedMetadata = () => {
    const video = videoRef.current;
    if (!video) return;
    video.loop = false;
  };

  const handleCanPlay = () => {
    if (playbackState === 'idle') {
      void attemptPlay(false);
    }
  };

  const handlePlay = () => {
    setPlaybackState('playing');
  };

  const handleEnded = () => {
    const video = videoRef.current;
    if (video) {
      video.pause();
    }
    setPlaybackState('ended');
  };

  const handleError = () => {
    setPlaybackState('error');
  };

  const showReplay = playbackState === 'ended';
  const showPlay = playbackState === 'blocked' || playbackState === 'error';

  return (
    <section
      aria-label="TeesZone school uniform manufacturing showcase video"
      className="relative w-full overflow-hidden bg-[#172747]"
    >
      {/* Full-width Cinematic Video Container */}
      <div className="relative h-[280px] w-full sm:h-[380px] md:h-[460px] lg:h-[540px] xl:h-[600px]">
        <video
          ref={videoRef}
          className="h-full w-full object-cover"
          src="/videos/teeszone-hero.mp4"
          poster="/images/hero-school-students.jpg"
          autoPlay
          muted
          playsInline
          loop={false}
          preload="metadata"
          onLoadedMetadata={handleLoadedMetadata}
          onCanPlay={handleCanPlay}
          onPlay={handlePlay}
          onEnded={handleEnded}
          onError={handleError}
        />

        {/* Subtle bottom scrim solely to keep floating service bar legible over any frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#172747]/45 via-[#172747]/15 to-transparent"
        />

        {/* Replay / Play Overlay Control */}
        {(showReplay || showPlay) && (
          <div className="absolute inset-0 z-10 flex items-center justify-center pb-14 sm:pb-16">
            <button
              type="button"
              onClick={() => void attemptPlay(showReplay)}
              aria-label={showReplay ? 'Replay showcase video' : 'Play showcase video'}
              className="group flex h-16 w-16 items-center justify-center rounded-full bg-white/95 text-[#172747] shadow-[0_12px_32px_rgba(23,39,71,0.32)] backdrop-blur-sm transition-all duration-200 hover:scale-105 hover:bg-[#FFD51C] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD51C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#172747] sm:h-[72px] sm:w-[72px]"
            >
              {showReplay ? (
                <RotateCcw
                  className="h-7 w-7 stroke-[1.85] transition-transform duration-300 group-hover:-rotate-45"
                  aria-hidden="true"
                />
              ) : (
                <Play
                  className="ml-0.5 h-7 w-7 fill-[#172747] stroke-[#172747] stroke-[1.5]"
                  aria-hidden="true"
                />
              )}
            </button>
          </div>
        )}

        {/* Existing 5-Item Floating Service Bar Overlaying Lower Part of Video */}
        <div className="absolute inset-x-0 bottom-3 z-20 sm:bottom-5 lg:bottom-6">
          <Container>
            <CapabilityStrip />
          </Container>
        </div>
      </div>
    </section>
  );
}
