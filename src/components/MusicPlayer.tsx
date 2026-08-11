import type { PlaylistTrack } from '../types/playlist'
import { formatClock, formatDuration, getArtistLabel } from '../lib/youtube'
import { PlayerControls } from './PlayerControls'
import { ProgressBar } from './ProgressBar'

interface MusicPlayerProps {
  playlistName: string
  coverArtUrl: string | null
  currentTrack: PlaylistTrack | null
  isPlaying: boolean
  isShuffled: boolean
  progressSeconds: number
  durationSeconds: number
  onPlayPause: () => void
  onPrevious: () => void
  onNext: () => void
  onShuffle: () => void
  onToggleQueue: () => void
  onSeek: (ratio: number) => void
}

export function MusicPlayer({
  playlistName,
  coverArtUrl,
  currentTrack,
  isPlaying,
  isShuffled,
  progressSeconds,
  durationSeconds,
  onPlayPause,
  onPrevious,
  onNext,
  onShuffle,
  onToggleQueue,
  onSeek,
}: MusicPlayerProps) {
  const title = currentTrack?.name ?? playlistName
  const subtitle = currentTrack
    ? getArtistLabel(currentTrack)
    : 'Press play to start'
  const art = currentTrack?.albumArtUrl ?? coverArtUrl
  const duration =
    durationSeconds > 0
      ? durationSeconds
      : currentTrack?.durationMs
        ? currentTrack.durationMs / 1000
        : 0

  return (
    <div className="animate-rise-in w-full max-w-[920px]">
      <div
        className="glass flex items-center gap-2 rounded-full px-2.5 py-2 shadow-[0_24px_70px_rgba(0,0,0,0.45)] sm:gap-4 sm:px-4 sm:py-2.5"
        style={{
          background:
            'linear-gradient(90deg, rgba(90,28,18,0.55) 0%, rgba(12,12,14,0.72) 42%, rgba(8,8,10,0.78) 100%)',
        }}
      >
        <div className="flex min-w-0 flex-[1.1] items-center gap-2.5 sm:gap-3">
          {art ? (
            <img
              src={art}
              alt=""
              className="h-10 w-10 shrink-0 rounded-md object-cover shadow-lg sm:h-11 sm:w-11"
            />
          ) : (
            <div className="h-10 w-10 shrink-0 rounded-md bg-white/10 sm:h-11 sm:w-11" />
          )}
          <div className="min-w-0 flex-1">
            <p className="truncate text-[0.8rem] font-semibold text-white sm:text-sm">
              {title}
            </p>
            <p className="truncate text-[0.7rem] text-white/55 sm:text-xs">
              {subtitle}
            </p>
          </div>
        </div>

        <div className="hidden min-w-0 flex-[1.15] md:block">
          <ProgressBar
            progress={progressSeconds}
            duration={duration}
            interactive={duration > 0}
            onSeek={onSeek}
            compact
            currentLabel={formatClock(progressSeconds)}
            durationLabel={
              duration > 0 ? formatClock(duration) : formatDuration(0)
            }
          />
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <div className="w-[4.75rem] md:hidden">
            <p className="text-center text-[0.65rem] text-white/65 tabular-nums">
              {formatClock(progressSeconds)} /{' '}
              {duration > 0 ? formatClock(duration) : '--:--'}
            </p>
          </div>

          <PlayerControls
            compact
            isPlaying={isPlaying}
            isShuffled={isShuffled}
            onPlayPause={onPlayPause}
            onPrevious={onPrevious}
            onNext={onNext}
            onShuffle={onShuffle}
            onToggleQueue={onToggleQueue}
            disableSkip={false}
          />
        </div>
      </div>
    </div>
  )
}
