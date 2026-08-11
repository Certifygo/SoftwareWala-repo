import { ListMusic, Pause, Play, Shuffle, SkipBack, SkipForward } from 'lucide-react'

interface PlayerControlsProps {
  isPlaying: boolean
  isShuffled: boolean
  onPlayPause: () => void
  onPrevious: () => void
  onNext: () => void
  onShuffle: () => void
  onToggleQueue: () => void
  disableSkip: boolean
  compact?: boolean
}

export function PlayerControls({
  isPlaying,
  isShuffled,
  onPlayPause,
  onPrevious,
  onNext,
  onShuffle,
  onToggleQueue,
  disableSkip,
  compact = false,
}: PlayerControlsProps) {
  const iconBtn =
    'rounded-full p-2 text-white/85 transition hover:bg-white/10 hover:text-white disabled:cursor-not-allowed disabled:opacity-35'
  const playBtn = compact
    ? 'flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-black shadow-[0_8px_24px_rgba(0,0,0,0.35)] transition hover:scale-105 active:scale-95'
    : 'flex h-14 w-14 items-center justify-center rounded-full bg-white text-black shadow-[0_10px_30px_rgba(0,0,0,0.35)] transition hover:scale-105 hover:bg-[#1db954] hover:text-black active:scale-95'

  return (
    <div
      className={`flex items-center ${
        compact ? 'justify-end gap-1 sm:gap-1.5' : 'justify-center gap-3 sm:gap-4'
      }`}
    >
      <button
        type="button"
        onClick={onPrevious}
        disabled={disableSkip}
        className={iconBtn}
        aria-label="Previous track"
        title="Previous"
      >
        <SkipBack
          className={`${compact ? 'h-4 w-4' : 'h-5 w-5'} fill-current`}
          strokeWidth={1.5}
        />
      </button>

      <button
        type="button"
        onClick={onPlayPause}
        className={playBtn}
        aria-label={isPlaying ? 'Pause' : 'Play'}
        title={isPlaying ? 'Pause' : 'Play'}
      >
        {isPlaying ? (
          <Pause
            className={`${compact ? 'h-4 w-4' : 'h-6 w-6'} fill-current`}
            strokeWidth={1.5}
          />
        ) : (
          <Play
            className={`${compact ? 'ml-0.5 h-4 w-4' : 'ml-0.5 h-6 w-6'} fill-current`}
            strokeWidth={1.5}
          />
        )}
      </button>

      <button
        type="button"
        onClick={onNext}
        disabled={disableSkip}
        className={iconBtn}
        aria-label="Next track"
        title="Next"
      >
        <SkipForward
          className={`${compact ? 'h-4 w-4' : 'h-5 w-5'} fill-current`}
          strokeWidth={1.5}
        />
      </button>

      <button
        type="button"
        onClick={onShuffle}
        className={`${iconBtn} ${isShuffled ? 'text-[#1db954] hover:text-[#1ed760]' : ''}`}
        aria-label={isShuffled ? 'Shuffle on' : 'Shuffle off'}
        title="Shuffle"
      >
        <Shuffle
          className={compact ? 'h-4 w-4' : 'h-5 w-5'}
          strokeWidth={1.75}
        />
      </button>

      <button
        type="button"
        onClick={onToggleQueue}
        className={iconBtn}
        aria-label="Open queue"
        title="Queue"
      >
        <ListMusic
          className={compact ? 'h-4 w-4' : 'h-5 w-5'}
          strokeWidth={1.75}
        />
      </button>
    </div>
  )
}
