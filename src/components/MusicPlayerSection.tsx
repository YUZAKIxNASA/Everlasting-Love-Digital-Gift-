import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Music2,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { giftConfig } from '../config/giftConfig';

interface MusicPlayerSectionProps {
  onBack: () => void;
  onNext: () => void;
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

const VISUALIZER_BAR_COUNT = 22;

export const MusicPlayerSection: React.FC<MusicPlayerSectionProps> = ({ onBack, onNext }) => {
  const tracks = giftConfig.music.tracks;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.75);
  const [isMuted, setIsMuted] = useState(false);
  const [audioUnavailable, setAudioUnavailable] = useState(false);
  const [bars, setBars] = useState<number[]>(() =>
    Array.from({ length: VISUALIZER_BAR_COUNT }, () => 16)
  );

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const currentTrack = tracks[currentIndex];

  // Keep audio element volume synced
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = isMuted ? 0 : volume;
  }, [volume, isMuted]);

  // Animated music visualization synchronized to active playback
  useEffect(() => {
    if (!isPlaying || audioUnavailable) {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      setBars(Array.from({ length: VISUALIZER_BAR_COUNT }, (_, i) => 14 + ((i * 5) % 10)));
      return;
    }

    let start = performance.now();
    const tick = (now: number) => {
      const elapsed = (now - start) / 1000;
      setBars(
        Array.from({ length: VISUALIZER_BAR_COUNT }, (_, idx) => {
          const waveA = Math.sin(elapsed * 4.4 + idx * 0.55) * 0.5 + 0.5;
          const waveB = Math.cos(elapsed * 2.9 + idx * 0.9) * 0.5 + 0.5;
          const centerWeight = 1 - Math.abs(idx - (VISUALIZER_BAR_COUNT - 1) / 2) / 14;
          return Math.round(16 + (waveA * 0.62 + waveB * 0.38) * 76 * Math.max(0.35, centerWeight));
        })
      );
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [isPlaying, audioUnavailable]);

  // Cleanly stop audio if section unmounts
  useEffect(() => {
    return () => {
      const audio = audioRef.current;
      if (audio) {
        audio.pause();
      }
    };
  }, []);

  const loadAndOptionallyPlay = async (nextIdx: number, shouldPlay: boolean) => {
    const audio = audioRef.current;
    setCurrentIndex(nextIdx);
    setCurrentTime(0);
    setDuration(0);
    setAudioUnavailable(false);

    if (!audio) return;
    audio.pause();
    audio.src = tracks[nextIdx].audioSrc;
    audio.load();

    if (!shouldPlay) {
      setIsPlaying(false);
      return;
    }

    try {
      await audio.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
      setAudioUnavailable(true);
    }
  };

  const handleTogglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    setAudioUnavailable(false);
    try {
      if (!audio.src || !audio.src.endsWith(currentTrack.audioSrc)) {
        audio.src = currentTrack.audioSrc;
        audio.load();
      }
      await audio.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
      setAudioUnavailable(true);
    }
  };

  const handlePrev = () => {
    const nextIdx = (currentIndex - 1 + tracks.length) % tracks.length;
    void loadAndOptionallyPlay(nextIdx, isPlaying);
  };

  const handleNext = () => {
    const nextIdx = (currentIndex + 1) % tracks.length;
    void loadAndOptionallyPlay(nextIdx, isPlaying);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number(e.target.value);
    setCurrentTime(value);
    if (audioRef.current && Number.isFinite(value)) {
      audioRef.current.currentTime = value;
    }
  };

  const progressPercent = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <section id="music" aria-labelledby="music-heading" className="romantic-card rounded-[30px] px-10 py-9">
      {/* Hidden native HTML5 audio element (strictly user-initiated playback, never autoplay) */}
      <audio
        ref={audioRef}
        src={currentTrack.audioSrc}
        preload="metadata"
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => {
          setDuration(e.currentTarget.duration);
          setAudioUnavailable(false);
        }}
        onEnded={handleNext}
        onError={() => {
          setIsPlaying(false);
          setAudioUnavailable(true);
        }}
      />

      {/* Section Header */}
      <div className="flex items-end justify-between gap-8">
        <div>
          <div className="flex items-center gap-2 text-sm font-medium text-[#B84A73]">
            <span>{giftConfig.music.kicker}</span>
            <span aria-hidden="true">·</span>
            <span>{tracks.length} Tracks Configured</span>
          </div>
          <h1
            id="music-heading"
            className="font-handwritten mt-2 text-[48px] font-bold leading-[1.1] text-[#4A192C]"
          >
            {giftConfig.music.heading}
          </h1>
          <p className="mt-2.5 max-w-[66ch] text-[15px] leading-relaxed text-[#744255]">
            {giftConfig.music.subtitle}
          </p>
        </div>
      </div>

      {/* Main 2-Column Music Player + Playlist Layout */}
      <div className="mt-7 grid grid-cols-12 items-stretch gap-7">
        {/* Left: Custom Romantic Vinyl Player */}
        <div className="col-span-7 flex flex-col justify-between rounded-[26px] border border-[#F3CEDE] bg-[#FFF8FB] p-8">
          <div className="flex items-center gap-7">
            {/* Cute Pastel Vinyl Disc */}
            <div
              aria-hidden="true"
              className={`relative flex h-36 w-36 shrink-0 items-center justify-center rounded-full border-[3px] border-[#6D3B47] bg-gradient-to-br from-[#F9BFD5] via-[#F29BBC] to-[#E2739F] shadow-[0_14px_26px_-10px_rgba(216,51,111,0.38)] ${
                isPlaying && !audioUnavailable ? 'animate-vinyl-spin' : ''
              }`}
            >
              <div className="h-28 w-28 rounded-full border border-white/40" />
              <div className="absolute h-20 w-20 rounded-full border border-white/35" />
              <div className="absolute flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#6D3B47] bg-[#FFFDFB]">
                <Music2 className="h-5 w-5 text-[#D8336F]" />
              </div>
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 text-xs font-medium text-[#9E6E80]">
                <span>
                  Track 0{currentIndex + 1} of 0{tracks.length}
                </span>
                <span aria-hidden="true">·</span>
                <span>{isPlaying ? 'Now Playing' : 'Ready to Play'}</span>
              </div>
              <h2 className="font-handwritten mt-1 truncate text-4xl font-bold text-[#4A192C]">
                {currentTrack.title}
              </h2>
              <p className="mt-1 text-sm font-medium text-[#7C4A5D]">{currentTrack.artist}</p>
              <p className="mt-2 text-xs leading-relaxed text-[#9E6E80]">{currentTrack.moodNote}</p>
            </div>
          </div>

          {/* Graceful Unavailable Audio Notice */}
          {audioUnavailable && (
            <div
              role="status"
              className="mt-5 flex items-start gap-3 rounded-2xl border border-[#F0BBD1] bg-white px-4 py-3.5 text-sm text-[#7C4A5D]"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#D8336F]" />
              <div>
                <p className="font-semibold text-[#4A192C]">Audio file is not added yet</p>
                <p className="mt-0.5 text-xs leading-relaxed">
                  To play this track, place a local audio file at{' '}
                  <span className="font-time text-[#B84A73]">public{currentTrack.audioSrc}</span>, or
                  select one of the built-in music-box melodies in the playlist.
                </p>
              </div>
            </div>
          )}

          {/* Animated Music Visualizer */}
          <div
            aria-hidden="true"
            className="mt-6 flex h-20 items-end justify-between gap-1.5 rounded-2xl border border-[#F4D3E1] bg-white px-5 py-3"
          >
            {bars.map((heightPct, idx) => (
              <div
                key={idx}
                className="w-full rounded-full bg-gradient-to-t from-[#D8336F] to-[#F7A8C4] transition-all duration-100"
                style={{
                  height: `${heightPct}%`,
                  opacity: isPlaying && !audioUnavailable ? 0.95 : 0.35,
                }}
              />
            ))}
          </div>

          {/* Seekable Progress Bar */}
          <div className="mt-5">
            <input
              type="range"
              aria-label="Track playback progress"
              min={0}
              max={duration || 100}
              step={0.1}
              value={currentTime}
              onChange={handleSeek}
              disabled={audioUnavailable || duration === 0}
              className="h-2 w-full cursor-pointer appearance-none rounded-full bg-[#F5D3E1] accent-[#D8336F] disabled:opacity-50"
              style={{
                background: `linear-gradient(to right, #D8336F ${progressPercent}%, #F5D3E1 ${progressPercent}%)`,
              }}
            />
            <div className="font-time mt-2 flex items-center justify-between text-xs text-[#8F5B6F]">
              <span>{formatTime(currentTime)}</span>
              <span>{duration > 0 ? formatTime(duration) : currentTrack.durationHint}</span>
            </div>
          </div>

          {/* Playback & Volume Controls */}
          <div className="mt-5 flex items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous track"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#EDB8CE] bg-white text-[#6B3348] transition-colors hover:bg-[#FCE4EE] hover:text-[#4A192C] cursor-pointer"
              >
                <SkipBack className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => void handleTogglePlay()}
                aria-label={isPlaying ? 'Pause music' : 'Play music'}
                className="flex h-14 w-14 items-center justify-center rounded-full bg-[#D8336F] text-white shadow-[0_10px_22px_-8px_rgba(216,51,111,0.55)] transition-colors hover:bg-[#BD235B] cursor-pointer"
              >
                {isPlaying ? (
                  <Pause className="h-6 w-6 fill-current" />
                ) : (
                  <Play className="ml-0.5 h-6 w-6 fill-current" />
                )}
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next track"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#EDB8CE] bg-white text-[#6B3348] transition-colors hover:bg-[#FCE4EE] hover:text-[#4A192C] cursor-pointer"
              >
                <SkipForward className="h-4 w-4" />
              </button>
            </div>

            {/* Volume Control */}
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setIsMuted((prev) => !prev)}
                aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F0C8D9] bg-white text-[#7C4A5D] hover:bg-[#FCE4EE] hover:text-[#4A192C] cursor-pointer"
              >
                {isMuted || volume === 0 ? (
                  <VolumeX className="h-4 w-4" />
                ) : (
                  <Volume2 className="h-4 w-4" />
                )}
              </button>
              <input
                type="range"
                aria-label="Volume"
                min={0}
                max={1}
                step={0.05}
                value={isMuted ? 0 : volume}
                onChange={(e) => {
                  setIsMuted(false);
                  setVolume(Number(e.target.value));
                }}
                className="h-1.5 w-28 cursor-pointer appearance-none rounded-full bg-[#F5D3E1] accent-[#D8336F]"
              />
            </div>
          </div>
        </div>

        {/* Right: Playlist Selector */}
        <div className="col-span-5 flex flex-col rounded-[26px] border border-[#F3CEDE] bg-[#FFFDFB] p-7">
          <div className="flex items-center justify-between border-b border-[#F8DCE7] pb-4">
            <h2 className="text-base font-semibold text-[#4A192C]">Birthday Playlist</h2>
            <span className="text-xs text-[#9E6E80]">Click any song to select</span>
          </div>

          <ul className="mt-4 flex-1 space-y-2.5">
            {tracks.map((track, idx) => {
              const active = idx === currentIndex;
              return (
                <li key={track.id}>
                  <button
                    type="button"
                    onClick={() => void loadAndOptionallyPlay(idx, true)}
                    className={`flex w-full items-center justify-between gap-4 rounded-2xl border px-4 py-3.5 text-left transition-colors cursor-pointer ${
                      active
                        ? 'border-[#D8336F] bg-[#FFF2F7]'
                        : 'border-[#F5D6E3] bg-white hover:border-[#E9B5CB] hover:bg-[#FFF8FB]'
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-3.5">
                      <span
                        className={`font-time flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${
                          active
                            ? 'bg-[#D8336F] text-white'
                            : 'bg-[#FCE8F0] text-[#8B566A]'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-[#4A192C]">
                          {track.title}
                        </p>
                        <p className="truncate text-xs text-[#8B566A]">{track.artist}</p>
                      </div>
                    </div>

                    <span className="font-time text-xs text-[#9E6E80] shrink-0">
                      {track.durationHint}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          <p className="mt-4 border-t border-[#F8DCE7] pt-3.5 text-xs leading-relaxed text-[#9E6E80]">
            Local audio files are read from <span className="font-time">public/assets/audio/</span>.
            Playback starts only when you press Play.
          </p>
        </div>
      </div>

      {/* Navigation Footer */}
      <div className="mt-8 flex items-center justify-between border-t border-[#F8DCE7] pt-6">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-xl border border-[#EDB8CE] bg-[#FFF8FB] px-5 py-3 text-sm font-medium text-[#7C4A5D] transition-colors hover:bg-[#FCE8F0] hover:text-[#4A192C] cursor-pointer whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back: Favorite Tulips</span>
        </button>

        <button
          type="button"
          onClick={onNext}
          className="inline-flex items-center gap-2.5 rounded-2xl bg-[#D8336F] px-7 py-3.5 text-base font-semibold text-white shadow-[0_12px_24px_-10px_rgba(216,51,111,0.48)] transition-colors hover:bg-[#BD235B] cursor-pointer whitespace-nowrap shrink-0"
        >
          <span>Next: Read Your Love Letter</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
};
