import type { PlaylistConfig } from '../types/playlist'

/**
 * Central configuration — change only this file for a new playlist page.
 *
 * 1. Paste your YouTube Music playlist URL into `youtubePlaylistUrl`
 * 2. Place background images under `public/backgrounds/` and list them in
 *    `backgroundImages` — they rotate every 4 minutes (looping).
 */
export const playlistConfig: PlaylistConfig = {
  youtubePlaylistUrl:
    'https://music.youtube.com/playlist?list=PLthUgfKOx3fMvdInmAN_1-DO8hCYUtcXO',

  backgroundImage: '/backgrounds/bg-1.png',

  backgroundImages: [
    '/backgrounds/bg-1.png',
    '/backgrounds/bg-6.png',
    '/backgrounds/bg-2.png',
    '/backgrounds/bg-7.png',
    '/backgrounds/bg-4.png',
    '/backgrounds/bg-5.png',
    '/backgrounds/bg-8.png',
  ],

  showOpenButton: true,
}
