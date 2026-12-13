import React, { useState, useRef, useEffect, useCallback } from 'react';
import type { TTMLLine, TTMLMetadata, TTMLDocument, SubmitLyricsResponse } from '@brus-lyrics/shared-types';
import { Navbar } from './components/Navbar.js';
import { HeroIntro } from './components/HeroIntro.js';
import { SongCardGrid } from './components/SongCardGrid.js';
import { MusicPlayerBar } from './components/MusicPlayerBar.js';
import { LyricsPopupModal } from './components/LyricsPopupModal.js';
import { DiscordAuthModal } from './components/DiscordAuthModal.js';
import { LegalDocumentation } from './components/LegalDocumentation.js';
import { ProfileView } from './components/ProfileView.js';
import { AdminPanel } from './components/AdminPanel.js';
import { DedicatedSongView } from './components/DedicatedSongView.js';
import { DedicatedArtistView } from './components/DedicatedArtistView.js';
import { AudioMetadataDeck } from './components/AudioMetadataDeck.js';
import { TapSyncMatrix } from './components/TapSyncMatrix.js';
import { LivePreviewDeck } from './components/LivePreviewDeck.js';
import { LogoIcon } from './components/LogoIcon.js';
import { normalizeString, cleanYouTubeTitle } from '@brus-lyrics/shared-types';

import { AudioPlayerEngine } from './lib/audio-player-engine.js';
import { SpotifyWebPlayer } from './lib/spotify-web-player.js';
import { YouTubePlayer } from './lib/youtube-player.js';
import {
  getStoredSpotifyToken,
  getStoredSpotifyRefreshToken,
  getStoredSpotifyUser,
  buildSpotifyOAuthUrl,
  exchangeSpotifyCodeForToken,
  parseSpotifyOAuthToken,
  refreshSpotifyToken,
  fetchSpotifyUserProfile,
  clearSpotifyAuth,
} from './lib/spotify-auth.js';
import {
  searchSongs,
  VERIFIED_FEATURED_TRACKS,
  resolveTrackPreviewUrl,
  resolveTrackArtwork,
} from './lib/spotify-service.js';
import {
  getStoredUser,
  clearUser,
  parseOAuthRedirectToken,
  fetchDiscordUserProfile,
} from './lib/discord-auth.js';
import { fetchLyricsForTrack } from './lib/lyrics-service.js';
import { serializeStudioToTTML, serializeLinesToLRC, serializeLinesToJSON } from './lib/ttml-serializer.js';
import { getApiBaseUrl, DEFAULT_PRODUCTION_API } from './lib/config.js';
import type { AppViewMode, DiscordUser, SpotifyUserProfile, UnifiedSongItem } from './lib/types.js';

const STUDIO_DRAFT_KEY = 'brus_lyrics_studio_draft';

function getTrackStorageKey(trackId: string): string {
  const clean = trackId.replace(/^spotify:track:/, '').replace(/^song_/, '').trim();
  return `brus_lyrics_draft_${clean}`;
}

function getStoredDraftForTrack(trackId: string): { metadata: TTMLMetadata; lines: TTMLLine[]; savedAt: number } | null {
  if (typeof window === 'undefined' || !trackId) return null;
  try {
    const raw = localStorage.getItem(getTrackStorageKey(trackId));
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function saveDraftForTrack(trackId: string, draft: { metadata: TTMLMetadata; lines: TTMLLine[]; savedAt: number }): void {
  if (typeof window === 'undefined' || !trackId) return;
  try {
    localStorage.setItem(getTrackStorageKey(trackId), JSON.stringify(draft));
  } catch {
    // Local storage quota fallback
  }
}

function getStoredStudioDraft(): { metadata: TTMLMetadata; lines: TTMLLine[]; savedAt: number } | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(STUDIO_DRAFT_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function downloadFile(content: string, filename: string, mimeType: string): void {
  if (typeof window === 'undefined') return;
  const blob = new Blob([content], { type: `${mimeType};charset=utf-8` });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export const App: React.FC = () => {
  // Navigation & View
  const [currentView, setCurrentView] = useState<AppViewMode>('discover');
  const [selectedSongForPage, setSelectedSongForPage] = useState<UnifiedSongItem | null>(null);
  const [selectedArtistForPage, setSelectedArtistForPage] = useState<string | null>(null);
  const [selectedUserForPage, setSelectedUserForPage] = useState<string | null>(null);
  const [songPageDocument, setSongPageDocument] = useState<TTMLDocument | null>(null);
  const [isLoadingSongLyrics, setIsLoadingSongLyrics] = useState<boolean>(false);
  const [user, setUser] = useState<DiscordUser | null>(() => getStoredUser());
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);

  // Spotify Authentication State
  const [spotifyToken, setSpotifyToken] = useState<string | null>(() => getStoredSpotifyToken());
  const [spotifyUser, setSpotifyUser] = useState<SpotifyUserProfile | null>(() => getStoredSpotifyUser());
  const isSpotifyPremium = Boolean(spotifyUser?.isPremium);

  // Playback Source: 'spotify' | 'youtube' | 'preview'
  const [currentPlaybackSource, setCurrentPlaybackSource] = useState<'spotify' | 'youtube' | 'preview'>('youtube');

  // Songs & Search State
  const [songs, setSongs] = useState<UnifiedSongItem[]>(VERIFIED_FEATURED_TRACKS);
  const [isSearching, setIsSearching] = useState<boolean>(false);

  // Playback & Lyrics State - initialize with first featured song
  const [activeSong, setActiveSong] = useState<UnifiedSongItem | null>(() => VERIFIED_FEATURED_TRACKS[0] || null);
  const [activeDocument, setActiveDocument] = useState<TTMLDocument | null>(null);
  const [isLoadingLyrics, setIsLoadingLyrics] = useState<boolean>(false);
  const [isLyricsPopupOpen, setIsLyricsPopupOpen] = useState<boolean>(false);

  // Player state
  const [currentTimeMs, setCurrentTimeMs] = useState<number>(0);
  const [durationMs, setDurationMs] = useState<number>(165600);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [volume, setVolume] = useState<number>(0.8);
  const [playbackRate, setPlaybackRate] = useState<number>(1.0);

  // Studio Workstation state
  const [studioRawTtml, setStudioRawTtml] = useState<string | null>(null);

  // Studio Workstation state - clean slate starting from zero
  const [studioMetadata, setStudioMetadata] = useState<TTMLMetadata>(() => {
    const draft = getStoredStudioDraft();
    if (draft?.metadata) return draft.metadata;
    return {
      title: '',
      artist: '',
      contributor: 'Community',
      durationMs: 0,
    };
  });

  const [studioLines, setStudioLines] = useState<TTMLLine[]>(() => {
    const draft = getStoredStudioDraft();
    if (draft?.lines && draft.lines.length > 0) return draft.lines;
    return [];
  });

  // Sync Editor Workstation Save & Export State
  const [saveStatus, setSaveStatus] = useState<{
    type: 'success' | 'warning' | 'info';
    message: string;
  } | null>(null);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(() => {
    const draft = getStoredStudioDraft();
    return draft?.savedAt ? new Date(draft.savedAt).toLocaleTimeString() : null;
  });

  // Player Engine References
  const audioEngineRef = useRef<AudioPlayerEngine | null>(null);
  const studioAudioRef = useRef<HTMLAudioElement | null>(null);
  const spotifyPlayerRef = useRef<SpotifyWebPlayer | null>(null);
  const youtubePlayerRef = useRef<YouTubePlayer | null>(null);

  // Synchronized refs to avoid reinitializing audio engines and tearing down connections
  const currentPlaybackSourceRef = useRef(currentPlaybackSource);
  currentPlaybackSourceRef.current = currentPlaybackSource;
  const activeSongRef = useRef(activeSong);
  activeSongRef.current = activeSong;

  // Initialize HTML5 / Synthetic Audio Engine
  useEffect(() => {
    const engine = new AudioPlayerEngine();
    audioEngineRef.current = engine;

    const unsubscribe = engine.subscribe({
      onTimeUpdate: (cur, dur) => {
        if (currentPlaybackSourceRef.current === 'preview') {
          setCurrentTimeMs(cur);
          if (dur > 0) setDurationMs(dur);
        }
      },
      onPlayStateChange: (playing) => {
        if (currentPlaybackSourceRef.current === 'preview') {
          setIsPlaying(playing);
        }
      },
      onEnded: () => {
        if (currentPlaybackSourceRef.current === 'preview') {
          setIsPlaying(false);
        }
      },
    });

    return () => {
      unsubscribe();
      engine.stop();
    };
  }, []);

  // Initialize YouTube IFrame Player (Free Full Track)
  useEffect(() => {
    const yt = new YouTubePlayer({
      onTimeUpdate: (cur, dur) => {
        if (currentPlaybackSourceRef.current === 'youtube') {
          setCurrentTimeMs(cur);
          if (dur > 0) setDurationMs(dur);
        }
      },
      onPlayStateChange: (playing) => {
        if (currentPlaybackSourceRef.current === 'youtube') {
          setIsPlaying(playing);
        }
      },
      onEnded: () => {
        if (currentPlaybackSourceRef.current === 'youtube') {
          setIsPlaying(false);
        }
      },
      onError: (err) => {
        console.warn('[YouTubePlayer] Playback error encountered, falling back to audio engine:', err);
        const song = activeSongRef.current;
        if (currentPlaybackSourceRef.current === 'youtube' && song) {
          setCurrentPlaybackSource('preview');
          if (audioEngineRef.current) {
            audioEngineRef.current.loadTrack(song.previewUrl, song.durationMs);
            audioEngineRef.current.play().catch(() => {});
          }
        }
      },
    });

    youtubePlayerRef.current = yt;
    yt.initialize('yt-player-mount');

    return () => {
      yt.destroy();
    };
  }, []);

  // Initialize Spotify Web Playback SDK if token is present
  useEffect(() => {
    if (!spotifyToken) return;

    const sp = new SpotifyWebPlayer({
      onTimeUpdate: (cur, dur) => {
        if (currentPlaybackSourceRef.current === 'spotify') {
          setCurrentTimeMs(cur);
          if (dur > 0) setDurationMs(dur);
        }
      },
      onPlayStateChange: (playing) => {
        if (currentPlaybackSourceRef.current === 'spotify') {
          setIsPlaying(playing);
        }
      },
      onError: (msg) => {
        // If Spotify error occurs (e.g. non-premium), fallback to YouTube or preview
        const song = activeSongRef.current;
        if (currentPlaybackSourceRef.current === 'spotify' && song?.ytmId) {
          setCurrentPlaybackSource('youtube');
          youtubePlayerRef.current?.loadVideo(song.ytmId, true);
        }
      },
    });

    spotifyPlayerRef.current = sp;
    sp.initialize(spotifyToken);

    return () => {
      sp.disconnect();
    };
  }, [spotifyToken]);

  // Handle OAuth Redirects (Spotify & Discord) and URL Parameters
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const hash = window.location.hash;
    const search = window.location.search;
    const urlParams = new URLSearchParams(search);
    const code = urlParams.get('code');
    const state = urlParams.get('state');

    const restorePreAuth = () => {
      try {
        const raw = sessionStorage.getItem('brus_spotify_pre_auth');
        if (raw) {
          sessionStorage.removeItem('brus_spotify_pre_auth');
          const data = JSON.parse(raw);
          if (data.currentView) {
            setCurrentView(data.currentView);
          }
          if (data.isLyricsPopupOpen) {
            setIsLyricsPopupOpen(true);
          }
          if (typeof data.timeMs === 'number' && data.timeMs > 0) {
            setCurrentTimeMs(data.timeMs);
          }
          const songToRestore: UnifiedSongItem | null =
            data.song ||
            (data.songId
              ? VERIFIED_FEATURED_TRACKS.find(
                  (s) => s.id === data.songId || s.spotifyId === data.songId
                ) || null
              : null);
          if (songToRestore) {
            setActiveSong(songToRestore);
            if (songToRestore.durationMs > 0) {
              setDurationMs(songToRestore.durationMs);
            }
            fetchLyricsForTrack(songToRestore)
              .then((doc) => {
                if (doc) setActiveDocument(doc);
              })
              .catch(() => {});
          }
        }
      } catch (err) {
        console.warn('Failed to restore pre-auth state:', err);
      }
    };

    // 1. Spotify PKCE Authorization Code redirect check
    if (code && (state === 'spotify_auth' || window.location.pathname.includes('/callback') || !state)) {
      exchangeSpotifyCodeForToken(code).then(async (spAuth) => {
        if (spAuth) {
          setSpotifyToken(spAuth.accessToken);
          const profile = await fetchSpotifyUserProfile(spAuth.accessToken);
          if (profile) {
            setSpotifyUser(profile);
          }
          restorePreAuth();
        }
        window.history.replaceState(null, '', '/');
      });
      return;
    }

    // 1b. Spotify OAuth hash redirect check (legacy implicit grant fallback)
    if (hash.includes('state=spotify_auth')) {
      const spAuth = parseSpotifyOAuthToken();
      if (spAuth) {
        setSpotifyToken(spAuth.accessToken);
        fetchSpotifyUserProfile(spAuth.accessToken).then((profile) => {
          if (profile) {
            setSpotifyUser(profile);
          }
        });
        restorePreAuth();
      }
      window.history.replaceState(null, '', window.location.pathname);
    }
    // 2. Discord OAuth redirect check
    else if (hash.includes('access_token')) {
      // Check for local dev relay state
      const hashParams = new URLSearchParams(hash);
      const stateParam = hashParams.get('state');
      if (stateParam && stateParam.startsWith('relay=')) {
        const relayOrigin = decodeURIComponent(stateParam.replace('relay=', ''));
        if (relayOrigin.startsWith('http://localhost:') || relayOrigin.startsWith('http://127.0.0.1:')) {
          window.location.href = `${relayOrigin}/#${hash}`;
          return;
        }
      }

      const redirectToken = parseOAuthRedirectToken();
      if (redirectToken) {
        fetchDiscordUserProfile(redirectToken).then((u) => {
          if (u) {
            setUser(u);
            setCurrentView('studio');
          }
        });
      }
      window.history.replaceState(null, '', '/');
    }

    // Automatic Spotify Session Renewal for Returning Sessions
    const storedRefresh = getStoredSpotifyRefreshToken();
    const storedToken = getStoredSpotifyToken();
    if (storedRefresh && !storedToken) {
      refreshSpotifyToken().then(async (newToken) => {
        if (newToken) {
          setSpotifyToken(newToken);
          const profile = await fetchSpotifyUserProfile(newToken);
          if (profile) setSpotifyUser(profile);
        }
      });
    }

    const path = window.location.pathname;
    const params = new URLSearchParams(window.location.search);

    // Clean callback URL cleanly so user does not 404 or get stuck on /callback or /auth/callback
    if (path.includes('/callback') || path.includes('/auth/callback')) {
      window.history.replaceState(null, '', '/');
    }

    const handlePopRoute = () => {
      const currentPath = window.location.pathname;
      const currentParams = new URLSearchParams(window.location.search);
      const modeParam = currentParams.get('mode');
      const songParam = currentParams.get('song');
      const artistParam = currentParams.get('artist');
      const userParam = currentParams.get('user');

      // Check /song/:id or /song/:slug/:id or ?song=:id
      const songMatch = currentPath.match(/^\/song\/(?:([^\/?#]+)\/)?([^\/?#]+)/i);
      const songId = songMatch ? decodeURIComponent(songMatch[2] || songMatch[1]) : songParam;
      if (songId) {
        const cleanId = songId.replace(/^song_/, '').replace(/^spotify:/i, '');
        const matched =
          VERIFIED_FEATURED_TRACKS.find(
            (s) => s.id === songId || s.spotifyId === cleanId || s.id === `song_${cleanId}`
          ) ||
          songs.find(
            (s) => s.id === songId || s.spotifyId === cleanId || s.id === `song_${cleanId}`
          );
        const songObj: UnifiedSongItem = matched || {
          id: cleanId,
          title: `Song ${cleanId}`,
          artist: 'Featured Artist',
          album: 'Single',
          artworkUrl: resolveTrackArtwork({ artworkUrl: null, spotifyId: cleanId }),
          durationMs: 180000,
          previewUrl: null,
          spotifyId: cleanId,
          source: 'verified',
          isSyllableSynced: false,
          contributor: 'Community',
        };
        setSelectedSongForPage(songObj);
        setCurrentView('song');
        setIsLoadingSongLyrics(true);
        fetchLyricsForTrack(songObj)
          .then((doc) => {
            setSongPageDocument(doc);
            if (doc?.metadata?.title && (songObj.title.startsWith('Song ') || !songObj.title)) {
              setSelectedSongForPage((prev) =>
                prev
                  ? {
                      ...prev,
                      title: doc.metadata.title || prev.title,
                      artist: doc.metadata.artist || prev.artist,
                    }
                  : prev
              );
            }
          })
          .catch(() => setSongPageDocument(null))
          .finally(() => setIsLoadingSongLyrics(false));
        return;
      }

      // Check /artist/:slug or ?artist=:slug
      const artistMatch = currentPath.match(/^\/artist\/([^\/?#]+)/i);
      const artistQuery = artistMatch ? decodeURIComponent(artistMatch[1]) : artistParam;
      if (artistQuery) {
        const matchedSong = VERIFIED_FEATURED_TRACKS.find(
          (s) => normalizeString(s.artist).replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '') === artistQuery
        );
        const finalArtist = matchedSong ? matchedSong.artist : artistQuery;
        setSelectedArtistForPage(finalArtist);
        setCurrentView('artist');
        return;
      }

      // Check /user/:username or ?user=:username
      const userMatch = currentPath.match(/^\/user\/([^\/?#]+)/i);
      const userQuery = userMatch ? decodeURIComponent(userMatch[1]) : userParam;
      if (userQuery) {
        setSelectedUserForPage(userQuery.replace(/^@/, ''));
        setCurrentView('profile');
        return;
      }

      // Direct routing
      if (currentPath.includes('/terms') || currentPath.includes('/legal') || modeParam === 'legal') {
        setCurrentView('legal');
      } else if (currentPath.includes('/profile') || modeParam === 'profile') {
        setSelectedUserForPage(getStoredUser()?.username || null);
        setCurrentView('profile');
      } else if (currentPath.includes('/admin') || modeParam === 'admin') {
        setCurrentView('admin');
      } else if (currentPath.includes('/sync') || currentPath.includes('/studio') || modeParam === 'studio') {
        setCurrentView('studio');
      } else if (currentPath === '/' || currentPath === '') {
        setCurrentView('discover');
      }
    };

    handlePopRoute();
    window.addEventListener('popstate', handlePopRoute);

    // External track query support
    const trackId = params.get('trackId');
    const title = params.get('title');
    const artist = params.get('artist');
    const duration = params.get('duration');

    if (title || artist || trackId) {
      const durNum = duration ? parseInt(duration, 10) : 180000;
      const songTitle = title || 'Incoming Track';
      const songArtist = artist || 'Unknown Artist';
      const platform = params.get('platform') || (trackId?.length === 22 ? 'spotify' : 'ytm');

      setStudioMetadata((prev) => ({
        ...prev,
        title: songTitle,
        artist: songArtist,
        ...(platform === 'spotify' && trackId ? { spotifyId: trackId } : {}),
        ...(platform === 'ytm' && trackId ? { ytmId: trackId } : {}),
        durationMs: durNum,
      }));
      setDurationMs(durNum);

      const matched = VERIFIED_FEATURED_TRACKS.find(
        (t) =>
          (trackId && (t.spotifyId === trackId || t.id.includes(trackId))) ||
          (title && t.title.toLowerCase().includes(title.toLowerCase()))
      );

      const matchedCover = matched?.artworkUrl || null;
      const targetSong: UnifiedSongItem = matched || {
        id: trackId ? `ext_${trackId}` : `ext_${Date.now()}`,
        spotifyId: platform === 'spotify' ? trackId : null,
        ytmId: platform === 'ytm' ? trackId : null,
        title: songTitle,
        artist: songArtist,
        album: 'Single',
        artworkUrl: resolveTrackArtwork({
          artworkUrl: matchedCover,
          ytmId: platform === 'ytm' ? trackId : null,
          spotifyId: platform === 'spotify' ? trackId : null,
        }),
        durationMs: durNum,
        previewUrl: null,
        source: platform === 'spotify' ? 'spotify' : 'verified',
        isSyllableSynced: false,
        contributor: user?.username || 'Community',
      };

      setActiveSong(targetSong);
      handlePlaySongCard(targetSong);
    }

    return () => {
      window.removeEventListener('popstate', handlePopRoute);
    };
  }, []);

  const activeSearchQueryRef = useRef<string>('');

  const fetchLiveCatalog = useCallback(async () => {
    if (activeSearchQueryRef.current) return;
    try {
      const apiBase = getApiBaseUrl().replace(/\/+$/, '');
      const res = await fetch(`${apiBase}/v1/catalog?limit=50`);
      if (res.ok) {
        const data = await res.json();
        if (data && Array.isArray(data.songs)) {
          const remoteSongs: UnifiedSongItem[] = data.songs.map((s: any) => ({
            id: s.id || (s.spotify_id ? `song_${s.spotify_id}` : `song_${s.ytm_id}`),
            spotifyId: s.spotify_id || undefined,
            ytmId: s.ytm_id || undefined,
            title: s.title,
            artist: s.artist,
            album: s.album || 'Catalog',
            artworkUrl: resolveTrackArtwork({
              artworkUrl: s.artwork_url || null,
              spotifyId: s.spotify_id || undefined,
              ytmId: s.ytm_id || undefined,
            }),
            durationMs: s.duration_ms,
            previewUrl: null,
            source: 'verified' as const,
            isSyllableSynced: true,
            contributor: s.contributor || 'Bru',
          }));

          if (!activeSearchQueryRef.current) {
            // Merge remote songs with VERIFIED_FEATURED_TRACKS so catalog is never reduced or lost
            const mergedMap = new Map<string, UnifiedSongItem>();
            for (const t of VERIFIED_FEATURED_TRACKS) {
              const k = (t.spotifyId || t.title).toLowerCase();
              mergedMap.set(k, t);
            }
            for (const r of remoteSongs) {
              const k = (r.spotifyId || r.title).toLowerCase();
              const existing = mergedMap.get(k);
              if (existing) {
                mergedMap.set(k, {
                  ...existing,
                  ...r,
                  artworkUrl: existing.artworkUrl || r.artworkUrl,
                });
              } else {
                mergedMap.set(k, r);
              }
            }
            setSongs(Array.from(mergedMap.values()));
          }
        }
      }
    } catch {
      // Fallback to existing songs
    }
  }, []);

  // Real-time catalog polling every 6 seconds
  useEffect(() => {
    fetchLiveCatalog();
    const interval = setInterval(fetchLiveCatalog, 6000);
    return () => clearInterval(interval);
  }, [fetchLiveCatalog]);

  // Search handler
  const handleSearch = useCallback(async (query: string) => {
    activeSearchQueryRef.current = query.trim();
    if (!query.trim()) {
      fetchLiveCatalog();
      return;
    }
    setIsSearching(true);
    try {
      const results = await searchSongs(query);
      setSongs(results);
    } catch {
      setSongs(VERIFIED_FEATURED_TRACKS);
    } finally {
      setIsSearching(false);
    }
  }, [fetchLiveCatalog]);

  // Deep-linking navigation functions
  const navigateToSongPage = useCallback((song: UnifiedSongItem) => {
    setSelectedSongForPage(song);
    setCurrentView('song');
    const cleanId = (song.spotifyId || song.id).replace(/^song_/, '').replace(/^spotify:/i, '');
    if (typeof window !== 'undefined') {
      window.history.pushState({ view: 'song', id: cleanId }, '', `/song/${encodeURIComponent(cleanId)}`);
    }
    setIsLoadingSongLyrics(true);
    fetchLyricsForTrack(song)
      .then((doc) => {
        setSongPageDocument(doc);
      })
      .catch(() => setSongPageDocument(null))
      .finally(() => setIsLoadingSongLyrics(false));
  }, []);

  const navigateToArtistPage = useCallback((artistName: string) => {
    setSelectedArtistForPage(artistName);
    setCurrentView('artist');
    const slug = normalizeString(artistName).replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '');
    if (typeof window !== 'undefined') {
      window.history.pushState({ view: 'artist', artist: artistName }, '', `/artist/${encodeURIComponent(slug || artistName)}`);
    }
  }, []);

  const navigateToUserPage = useCallback((username: string) => {
    const clean = username.replace(/^@/, '');
    setSelectedUserForPage(clean);
    setCurrentView('profile');
    if (typeof window !== 'undefined') {
      window.history.pushState({ view: 'profile', user: clean }, '', `/user/${encodeURIComponent(clean)}`);
    }
  }, []);

  const navigateToView = useCallback((view: AppViewMode) => {
    const targetView: AppViewMode = view === 'studio' ? 'discover' : view;
    if (targetView === 'profile') {
      setSelectedUserForPage(user?.username || null);
    }
    setCurrentView(targetView);
    if (typeof window !== 'undefined') {
      const path = targetView === 'discover' ? '/' : `/${targetView}`;
      window.history.pushState({ view: targetView }, '', path);
      if (window.document) {
        if (view === 'discover') {
          window.document.title = 'BruLyrics - Syllable-Synchronized Lyrics & Player';
        } else if (view === 'studio') {
          window.document.title = 'Sync Studio | BruLyrics';
        } else if (view === 'admin') {
          window.document.title = 'Admin Console | BruLyrics';
        } else if (view === 'profile') {
          window.document.title = 'Profile | BruLyrics';
        } else if (view === 'legal') {
          window.document.title = 'Terms of Service & Copyright | BruLyrics';
        }
      }
    }
  }, [user]);

  // Open sync workstation preloaded with track metadata, audio, and synchronized lyrics
  const handleOpenStudioWithTrack = useCallback(async (song: UnifiedSongItem) => {
    const meta: TTMLMetadata = {
      title: song.title,
      artist: song.artist,
      album: song.album || undefined,
      spotifyId: song.spotifyId || undefined,
      ytmId: song.ytmId || undefined,
      durationMs: song.durationMs,
      platformTarget: 'both',
    };

    setStudioMetadata(meta);
    if (song.durationMs > 0) {
      setDurationMs(song.durationMs);
    }
    setActiveSong(song);
    setCurrentTimeMs(0);

    // Stop currently running playback engines
    audioEngineRef.current?.pause();
    youtubePlayerRef.current?.pause();
    spotifyPlayerRef.current?.pause();

    // Auto-switch audio playback engine to this track
    if (song.ytmId && youtubePlayerRef.current) {
      setCurrentPlaybackSource('youtube');
      youtubePlayerRef.current.loadVideo(song.ytmId, false);
    } else if (song.previewUrl && audioEngineRef.current) {
      setCurrentPlaybackSource('preview');
      audioEngineRef.current.loadTrack(song.previewUrl, song.durationMs);
    } else {
      resolveTrackPreviewUrl(song.title, song.artist).then((url) => {
        if (url && audioEngineRef.current) {
          audioEngineRef.current.loadTrack(url, song.durationMs);
        }
      });
    }

    // Auto-fetch synchronized lyrics for workstation or load saved track draft
    setStudioRawTtml(null);
    try {
      const trackKey = song.spotifyId || song.id;
      const savedDraft = getStoredDraftForTrack(trackKey);
      if (savedDraft && savedDraft.lines && savedDraft.lines.length > 0) {
        setStudioLines(savedDraft.lines);
        if (savedDraft.metadata) {
          setStudioMetadata((prev) => ({ ...prev, ...savedDraft.metadata }));
        }
      } else {
        const doc = await fetchLyricsForTrack(song);
        if (doc && doc.lines && doc.lines.length > 0) {
          setStudioLines(doc.lines);
          setActiveDocument(doc);
        } else {
          setStudioLines([]);
        }
      }
    } catch {
      setStudioLines([]);
    }

    setCurrentView('studio');
  }, []);

  // Studio metadata & song change handler (triggered by TTML/LRC/JSON upload or editor edits)
  const handleStudioMetadataChange = useCallback(
    (meta: Partial<TTMLMetadata>, newLines?: TTMLLine[], rawXml?: string) => {
      if (rawXml !== undefined) {
        setStudioRawTtml(rawXml || null);
      }
      setStudioMetadata((prev) => {
        const merged: TTMLMetadata = { ...prev, ...meta };
        if (merged.title) {
          const cleaned = cleanYouTubeTitle(merged.title, merged.artist);
          merged.title = cleaned.title;
          if (cleaned.artist && (!merged.artist || merged.artist === 'Unknown Artist')) {
            merged.artist = cleaned.artist;
          }
        }

        // Match against VERIFIED_FEATURED_TRACKS if spotifyId / ytmId / album is missing
        const matched = VERIFIED_FEATURED_TRACKS.find((t) => {
          if (merged.spotifyId && t.spotifyId === merged.spotifyId) return true;
          if (merged.ytmId && t.ytmId === merged.ytmId) return true;
          if (merged.title && t.title.toLowerCase() === merged.title.trim().toLowerCase()) {
            if (!merged.artist || t.artist.toLowerCase().includes(merged.artist.trim().toLowerCase()) || merged.artist.toLowerCase().includes(t.artist.toLowerCase())) {
              return true;
            }
          }
          return false;
        });

        if (matched) {
          if (!merged.spotifyId && matched.spotifyId) merged.spotifyId = matched.spotifyId;
          if (!merged.ytmId && matched.ytmId) merged.ytmId = matched.ytmId;
          if (!merged.album && matched.album) merged.album = matched.album;
        }

        const dur =
          merged.durationMs ||
          (newLines && newLines.length > 0
            ? newLines[newLines.length - 1]!.end
            : durationMs || 180000);
        merged.durationMs = dur;

        const isSameSong = Boolean(
          activeSong &&
          merged.title &&
          activeSong.title &&
          activeSong.title.trim().toLowerCase() === merged.title.trim().toLowerCase()
        );

        const songTitle = merged.title || matched?.title || (isSameSong ? activeSong?.title : undefined) || 'Imported Track';
        const songArtist = merged.artist || matched?.artist || (isSameSong ? activeSong?.artist : undefined) || 'Unknown Artist';
        const cleanYtmId = merged.ytmId?.trim() || matched?.ytmId || (isSameSong ? activeSong?.ytmId : null);
        const cleanSpotifyId = merged.spotifyId?.trim() || matched?.spotifyId || (isSameSong ? activeSong?.spotifyId : null);
        const songId = cleanSpotifyId || cleanYtmId || matched?.id || (isSameSong ? activeSong?.id : null) || `track_${Date.now()}`;

        const updatedSong: UnifiedSongItem = {
          id: songId,
          title: songTitle,
          artist: songArtist,
          album: merged.album || matched?.album || (isSameSong ? activeSong?.album : undefined) || 'Single',
          artworkUrl: resolveTrackArtwork({
            artworkUrl: matched?.artworkUrl || (isSameSong ? activeSong?.artworkUrl : undefined),
            ytmId: cleanYtmId,
            spotifyId: cleanSpotifyId,
          }),
          durationMs: dur,
          previewUrl: matched?.previewUrl || null,
          spotifyId: cleanSpotifyId || undefined,
          ytmId: cleanYtmId || undefined,
          source: cleanSpotifyId ? 'spotify' : 'verified',
          isSyllableSynced: newLines ? newLines.some((l) => l.syllables && l.syllables.length > 1) : true,
          contributor: user?.username || merged.contributor || 'Community',
        };

        const currentKey = cleanSpotifyId || cleanYtmId || songId;
        if (currentKey && newLines && newLines.length > 0) {
          saveDraftForTrack(currentKey, {
            metadata: merged,
            lines: newLines,
            savedAt: Date.now(),
          });
        }

        setActiveSong(updatedSong);
        setDurationMs(dur);
        setCurrentTimeMs(0);

        // Auto-switch audio playback engine to the newly loaded song
        if (cleanYtmId && youtubePlayerRef.current) {
          setCurrentPlaybackSource('youtube');
          youtubePlayerRef.current.loadVideo(cleanYtmId, false);
        } else if (cleanSpotifyId && isSpotifyPremium && spotifyPlayerRef.current) {
          setCurrentPlaybackSource('spotify');
        } else if (audioEngineRef.current) {
          resolveTrackPreviewUrl(songTitle, songArtist).then((url) => {
            if (url && audioEngineRef.current) {
              audioEngineRef.current.loadTrack(url, dur);
            }
          });
        }

        return merged;
      });

      if (newLines && newLines.length > 0) {
        setStudioLines(newLines);
        // CRITICAL: Synchronize activeDocument so the lyrics view / popup immediately has these uncompressed syllable lyrics
        setActiveDocument({
          metadata: {
            title: meta.title || studioMetadata.title,
            artist: meta.artist || studioMetadata.artist,
            durationMs: meta.durationMs || (newLines[newLines.length - 1]?.end ?? 0),
            ...meta,
          },
          lines: newLines,
          rawXml: rawXml || studioRawTtml || undefined,
        });
      }
    },
    [activeSong, durationMs, user, isSpotifyPremium, studioMetadata.title, studioMetadata.artist, studioRawTtml]
  );

  // Line change handler that invalidates stale raw TTML and auto-persists drafts
  const handleStudioLinesChange = useCallback(
    (newLines: TTMLLine[]) => {
      setStudioLines(newLines);
      setStudioRawTtml(null);
      // Synchronize activeDocument with line changes
      setActiveDocument((prev) => {
        if (!prev) {
          return {
            metadata: studioMetadata,
            lines: newLines,
          };
        }
        return {
          ...prev,
          lines: newLines,
          rawXml: undefined,
        };
      });
      const key = activeSong?.spotifyId || activeSong?.ytmId || activeSong?.id;
      if (key && newLines.length > 0) {
        saveDraftForTrack(key, {
          metadata: studioMetadata,
          lines: newLines,
          savedAt: Date.now(),
        });
      }
    },
    [activeSong, studioMetadata]
  );

  // Play Song Card Handler: Selects best available audio source and starts playback
  const handlePlaySongCard = useCallback(async (song: UnifiedSongItem) => {
    let playableSong = song;

    // Resolve audio preview stream if needed
    if (!playableSong.previewUrl) {
      const resolved = await resolveTrackPreviewUrl(playableSong.title, playableSong.artist);
      if (resolved) {
        playableSong = { ...playableSong, previewUrl: resolved };
      }
    }

    setActiveSong(playableSong);
    setIsLyricsPopupOpen(true);
    setIsLoadingLyrics(true);
    setDurationMs(playableSong.durationMs || 180000);

    // Stop currently running playback engines
    audioEngineRef.current?.pause();
    youtubePlayerRef.current?.pause();
    spotifyPlayerRef.current?.pause();

    // Source Selection Priority:
    // 1. Spotify Web Playback SDK (if user connected with Spotify Premium)
    // 2. YouTube Music (Free Full Song Playback for any track with ytmId)
    // 3. Audio Preview (30-second iTunes / synthetic fallback)
    if (spotifyToken && isSpotifyPremium && playableSong.spotifyId && spotifyPlayerRef.current) {
      setCurrentPlaybackSource('spotify');
      await spotifyPlayerRef.current.playTrack(playableSong.spotifyId, 0);
    } else if (playableSong.ytmId && youtubePlayerRef.current) {
      setCurrentPlaybackSource('youtube');
      youtubePlayerRef.current.loadVideo(playableSong.ytmId, true);

      // Auto-fallback watchdog: if YouTube does not start or fails within 3.5s, switch to preview
      setTimeout(() => {
        if (youtubePlayerRef.current && !youtubePlayerRef.current.getIsPlaying() && audioEngineRef.current) {
          console.warn('[YouTubeWatchdog] YouTube playback not detected within 3.5s, activating audio preview fallback');
          setCurrentPlaybackSource('preview');
          audioEngineRef.current.loadTrack(playableSong.previewUrl, playableSong.durationMs);
          audioEngineRef.current.play().catch(() => {});
        }
      }, 3500);
    } else if (audioEngineRef.current) {
      setCurrentPlaybackSource('preview');
      audioEngineRef.current.loadTrack(playableSong.previewUrl, playableSong.durationMs);
      await audioEngineRef.current.play().catch(() => {});
    }

    // Update studio metadata
    setStudioMetadata((prev) => ({
      ...prev,
      title: playableSong.title,
      artist: playableSong.artist,
      album: playableSong.album,
      spotifyId: playableSong.spotifyId || undefined,
      ytmId: playableSong.ytmId || undefined,
      durationMs: playableSong.durationMs,
    }));

    // Fetch synchronized lyrics
    try {
      const doc = await fetchLyricsForTrack(playableSong);
      setActiveDocument(doc);
      if (doc && doc.lines && doc.lines.length > 0) {
        setStudioLines(doc.lines);
      }
    } catch {
      setActiveDocument(null);
    } finally {
      setIsLoadingLyrics(false);
    }
  }, [spotifyToken, isSpotifyPremium]);

  // Audio control callbacks routed to active playback source
  const handleTogglePlay = () => {
    if (currentPlaybackSource === 'spotify' && spotifyPlayerRef.current) {
      if (isPlaying) spotifyPlayerRef.current.pause();
      else spotifyPlayerRef.current.resume();
    } else if (currentPlaybackSource === 'youtube' && youtubePlayerRef.current) {
      if (isPlaying) youtubePlayerRef.current.pause();
      else youtubePlayerRef.current.play();
    } else if (audioEngineRef.current) {
      if (isPlaying) audioEngineRef.current.pause();
      else audioEngineRef.current.play();
    }
  };

  const handleSeek = (targetMs: number) => {
    setCurrentTimeMs(targetMs);
    if (currentPlaybackSource === 'spotify' && spotifyPlayerRef.current) {
      spotifyPlayerRef.current.seek(targetMs);
    } else if (currentPlaybackSource === 'youtube' && youtubePlayerRef.current) {
      youtubePlayerRef.current.seek(targetMs);
    } else if (audioEngineRef.current) {
      audioEngineRef.current.seek(targetMs);
    }
  };

  const handleChangeVolume = (vol: number) => {
    setVolume(vol);
    audioEngineRef.current?.setVolume(vol);
    spotifyPlayerRef.current?.setVolume(vol);
    youtubePlayerRef.current?.setVolume(vol);
  };

  const handleChangePlaybackRate = (rate: number) => {
    setPlaybackRate(rate);
    audioEngineRef.current?.setPlaybackRate(rate);
  };

  // Auth callbacks
  const handleSignOut = () => {
    clearUser();
    setUser(null);
    if (currentView === 'studio' || currentView === 'admin' || currentView === 'profile') {
      setCurrentView('discover');
    }
  };

  const handleAuthSuccess = (authenticatedUser: DiscordUser) => {
    setUser(authenticatedUser);
    setCurrentView('studio');
  };

  const handleConnectSpotify = async () => {
    try {
      if (typeof window !== 'undefined') {
        sessionStorage.setItem(
          'brus_spotify_pre_auth',
          JSON.stringify({
            song: activeSong || null,
            songId: activeSong?.id || null,
            timeMs: currentTimeMs,
            isLyricsPopupOpen,
            currentView,
          })
        );
      }
      const authUrl = await buildSpotifyOAuthUrl();
      window.location.href = authUrl;
    } catch (err) {
      console.error('Failed to initiate Spotify connection:', err);
    }
  };

  const handleDisconnectSpotify = () => {
    clearSpotifyAuth();
    setSpotifyToken(null);
    setSpotifyUser(null);
    if (currentPlaybackSource === 'spotify') {
      if (activeSong?.ytmId && youtubePlayerRef.current) {
        setCurrentPlaybackSource('youtube');
        youtubePlayerRef.current.loadVideo(activeSong.ytmId, true);
      } else {
        setCurrentPlaybackSource('preview');
        audioEngineRef.current?.play();
      }
    }
  };

  // Sync Editor Workstation Save & Export Handlers
  const getExportBaseName = () => {
    const raw = `${studioMetadata.artist || 'artist'}_${studioMetadata.title || 'lyrics'}`;
    return raw.replace(/[^a-zA-Z0-9_-]/g, '_').toLowerCase();
  };

  const handleExportTTML = () => {
    const xml = studioRawTtml || serializeStudioToTTML(studioMetadata, studioLines);
    downloadFile(xml, `${getExportBaseName()}.ttml`, 'application/xml');
  };

  const handleExportLRC = () => {
    const lrc = serializeLinesToLRC(studioMetadata, studioLines);
    downloadFile(lrc, `${getExportBaseName()}.lrc`, 'text/plain');
  };

  const handleExportJSON = () => {
    const json = serializeLinesToJSON(studioMetadata, studioLines);
    downloadFile(json, `${getExportBaseName()}.json`, 'application/json');
  };

  const handleSaveStudioWork = async () => {
    const matchedTrack = VERIFIED_FEATURED_TRACKS.find(
      (t) =>
        (studioMetadata.title && t.title.toLowerCase() === studioMetadata.title.trim().toLowerCase()) ||
        (activeSong?.title && t.title.toLowerCase() === activeSong.title.trim().toLowerCase())
    );
    const effectiveSpotifyId =
      (studioMetadata.platformTarget === 'ytm' ? null : studioMetadata.spotifyId) ||
      activeSong?.spotifyId ||
      matchedTrack?.spotifyId ||
      null;
    const effectiveYtmId =
      (studioMetadata.platformTarget === 'spotify' ? null : studioMetadata.ytmId) ||
      activeSong?.ytmId ||
      matchedTrack?.ytmId ||
      null;
    const trackKey = effectiveSpotifyId || effectiveYtmId || activeSong?.id || 'current';

    // 1. Immediately cache locally both per-track and in general draft so no work is ever lost
    try {
      const draftObj = {
        metadata: {
          ...studioMetadata,
          spotifyId: effectiveSpotifyId || undefined,
          ytmId: effectiveYtmId || undefined,
        },
        lines: studioLines,
        savedAt: Date.now(),
      };
      saveDraftForTrack(trackKey, draftObj);
      localStorage.setItem(STUDIO_DRAFT_KEY, JSON.stringify(draftObj));
      const timeStr = new Date().toLocaleTimeString();
      setLastSavedAt(timeStr);
    } catch {
      // Local storage quota or unavailable
    }

    // 2. Submit to Cloudflare Worker API
    setIsSaving(true);
    setSaveStatus({
      type: 'info',
      message: 'Submitting synchronized lyrics to catalog...',
    });

    const xml = studioRawTtml || serializeStudioToTTML(studioMetadata, studioLines);
    const duration =
      studioMetadata.durationMs ||
      (studioLines.length > 0 ? studioLines[studioLines.length - 1]!.end : (activeSong?.durationMs || 180000));
    const effectiveContributor = user?.username ? `@${user.username}` : (studioMetadata.contributor || 'Community');

    const payload = {
      metadata: {
        title: studioMetadata.title || activeSong?.title || 'Untitled Track',
        artist: studioMetadata.artist || activeSong?.artist || 'Unknown Artist',
        album: studioMetadata.album || activeSong?.album || null,
        durationMs: duration,
        spotifyId: effectiveSpotifyId,
        ytmId: effectiveYtmId,
        isrc: studioMetadata.isrc || null,
        contributor: effectiveContributor,
        platformTarget: studioMetadata.platformTarget || 'both',
      },
      platformTarget: studioMetadata.platformTarget || 'both',
      ttmlRaw: xml,
      contributor: effectiveContributor,
    };

    setActiveDocument({
      metadata: {
        ...studioMetadata,
        spotifyId: effectiveSpotifyId || undefined,
        ytmId: effectiveYtmId || undefined,
      },
      lines: studioLines,
      rawXml: xml,
    });

    const adminQuery = user
      ? `?adminUser=${encodeURIComponent(user.username)}&adminId=${encodeURIComponent(user.id)}`
      : '';
    const targetUrl = `${getApiBaseUrl().replace(/\/+$/, '')}/v1/submit${adminQuery}`;
    const submitHeaders: Record<string, string> = {
      'Content-Type': 'application/json',
    };
    if (user) {
      submitHeaders['X-Admin-User'] = user.username;
      submitHeaders['X-Admin-Id'] = user.id;
    }

    try {
      let response: Response;
      try {
        response = await fetch(targetUrl, {
          method: 'POST',
          headers: submitHeaders,
          body: JSON.stringify(payload),
        });
      } catch (networkErr: any) {
        if (!targetUrl.startsWith(DEFAULT_PRODUCTION_API)) {
          response = await fetch(`${DEFAULT_PRODUCTION_API}/v1/submit${adminQuery}`, {
            method: 'POST',
            headers: submitHeaders,
            body: JSON.stringify(payload),
          });
        } else {
          throw networkErr;
        }
      }

      if (!response.ok && !targetUrl.startsWith(DEFAULT_PRODUCTION_API)) {
        try {
          const fallbackRes = await fetch(`${DEFAULT_PRODUCTION_API}/v1/submit${adminQuery}`, {
            method: 'POST',
            headers: submitHeaders,
            body: JSON.stringify(payload),
          });
          if (fallbackRes.ok) response = fallbackRes;
        } catch {
          // Keep primary response
        }
      }

      const data: SubmitLyricsResponse = await response.json();

      if (response.ok && data.success) {
        setSaveStatus({
          type: 'success',
          message: `Saved locally and published as @${effectiveContributor}: ${data.message} (${data.action})`,
        });
        fetchLiveCatalog();
      } else {
        setSaveStatus({
          type: 'warning',
          message: `Draft preserved in local storage. Note: ${data.message || 'Submission pending'}`,
        });
      }
    } catch (err: any) {
      setSaveStatus({
        type: 'warning',
        message: `Draft preserved in local storage. Offline note: ${err?.message || 'Network unavailable'}`,
      });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="app-shell">
      {/* YouTube IFrame Player mount */}
      <div
        id="yt-player-mount"
        style={{
          position: 'fixed',
          bottom: 0,
          right: 0,
          width: 240,
          height: 180,
          clipPath: 'inset(100%)',
          clip: 'rect(0 0 0 0)',
          pointerEvents: 'none',
          zIndex: -9999,
        }}
      />

      {/* Top Sticky Minimalist Header */}
      <Navbar
        currentView={currentView}
        onSelectView={(view) => {
          if (view === 'studio' && !user) {
            setIsAuthModalOpen(true);
          } else {
            navigateToView(view);
          }
        }}
        user={user}
        onOpenAuthModal={() => setIsAuthModalOpen(true)}
        onSignOut={handleSignOut}
      />

      {/* Main View Switching */}
      <main className="app-main-content">
        {currentView === 'discover' && (
          <div className="discover-page-wrap">
            <HeroIntro
              onSearch={handleSearch}
              isSearching={isSearching}
              totalTracksCount={songs.length}
              catalogSongs={songs}
              onQuickPlay={handlePlaySongCard}
              onQuickAdd={handleOpenStudioWithTrack}
              onOpenSongPage={navigateToSongPage}
            />

            <SongCardGrid
              songs={songs}
              currentTrackId={activeSong?.id}
              isPlaying={isPlaying}
              onSelectAndPlay={handlePlaySongCard}
              onOpenSongPage={navigateToSongPage}
              onOpenArtistPage={navigateToArtistPage}
              onOpenStudio={handleOpenStudioWithTrack}
              isLoading={isSearching}
              spotifyUser={spotifyUser}
            />
          </div>
        )}

        {currentView === 'studio' && (
          <div className="studio-container-wrap">
            <div className="workstation-container">
              {/* Top Workstation Header with Logo, High-Contrast Save, and Export Actions */}
              <header className="workstation-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
                <div className="brand-title" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <LogoIcon size={22} color="#ffffff" />
                  <span>BruLyrics Studio</span>
                  <span className="brand-badge">Syllable Workstation</span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                  {lastSavedAt && (
                    <span style={{ fontSize: 11, color: '#71717a', marginRight: 4 }}>
                      Draft saved {lastSavedAt}
                    </span>
                  )}

                  {/* Prominent High-Contrast Primary Save Button */}
                  <button
                    type="button"
                    onClick={handleSaveStudioWork}
                    disabled={isSaving}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 8,
                      backgroundColor: '#ffffff',
                      color: '#09090b',
                      fontWeight: 700,
                      fontSize: 13,
                      padding: '8px 18px',
                      borderRadius: 6,
                      border: '1px solid #ffffff',
                      cursor: isSaving ? 'wait' : 'pointer',
                      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.3)',
                      transition: 'all 0.15s ease',
                    }}
                    title="Save draft locally and publish to catalog"
                  >
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
                      <polyline points="17 21 17 13 7 13 7 21" />
                      <polyline points="7 3 7 8 15 8" />
                    </svg>
                    <span>{isSaving ? 'Saving...' : 'Save'}</span>
                  </button>

                  {/* Quick Export Button Group */}
                  <div style={{ display: 'inline-flex', borderRadius: 6, overflow: 'hidden', border: '1px solid #2e2e38' }}>
                    <button
                      type="button"
                      onClick={handleExportTTML}
                      style={{
                        backgroundColor: '#18181f',
                        color: '#e4e4e7',
                        fontSize: 12,
                        fontWeight: 600,
                        padding: '8px 12px',
                        border: 'none',
                        borderRight: '1px solid #2e2e38',
                        cursor: 'pointer',
                      }}
                      title="Download TTML XML file"
                    >
                      Export TTML
                    </button>
                    <button
                      type="button"
                      onClick={handleExportLRC}
                      style={{
                        backgroundColor: '#18181f',
                        color: '#e4e4e7',
                        fontSize: 12,
                        fontWeight: 600,
                        padding: '8px 12px',
                        border: 'none',
                        borderRight: '1px solid #2e2e38',
                        cursor: 'pointer',
                      }}
                      title="Download Synced LRC file"
                    >
                      Export LRC
                    </button>
                    <button
                      type="button"
                      onClick={handleExportJSON}
                      style={{
                        backgroundColor: '#18181f',
                        color: '#e4e4e7',
                        fontSize: 12,
                        fontWeight: 600,
                        padding: '8px 12px',
                        border: 'none',
                        cursor: 'pointer',
                      }}
                      title="Download JSON format lyrics"
                    >
                      Export JSON
                    </button>
                  </div>

                  {user ? (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginLeft: 8 }}>
                      <span className="header-status">
                        Contributor: <strong style={{ color: '#f4f4f6' }}>@{user.username}</strong>
                      </span>
                      <span className="brand-badge" style={{ color: '#4ade80' }}>
                        VERIFIED
                      </span>
                    </div>
                  ) : (
                    <button
                      type="button"
                      className="brand-badge"
                      style={{ cursor: 'pointer', background: '#1c1c24', color: '#a1a1aa', border: '1px solid #33333d', marginLeft: 8 }}
                      onClick={() => setIsAuthModalOpen(true)}
                    >
                      Sign in to Publish
                    </button>
                  )}
                </div>
              </header>

              {/* Status Banner / Toast */}
              {saveStatus && (
                <div
                  style={{
                    margin: '12px 0',
                    padding: '10px 16px',
                    borderRadius: 6,
                    fontSize: 13,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    backgroundColor:
                      saveStatus.type === 'success'
                        ? '#052e16'
                        : saveStatus.type === 'warning'
                        ? '#271d05'
                        : '#18181f',
                    border: `1px solid ${
                      saveStatus.type === 'success'
                        ? '#15803d'
                        : saveStatus.type === 'warning'
                        ? '#a16207'
                        : '#3b82f6'
                    }`,
                    color:
                      saveStatus.type === 'success'
                        ? '#86efac'
                        : saveStatus.type === 'warning'
                        ? '#fde047'
                        : '#93c5fd',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <svg width="15" height="15" viewBox="0 0 16 16" fill="currentColor">
                      <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z"/>
                      <path d="M10.97 4.97a.235.235 0 0 0-.02.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-1.071-1.05z"/>
                    </svg>
                    <span>{saveStatus.message}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSaveStatus(null)}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: 'inherit',
                      cursor: 'pointer',
                      padding: '2px 6px',
                      fontSize: 14,
                      opacity: 0.7,
                    }}
                    aria-label="Dismiss notice"
                  >
                    ×
                  </button>
                </div>
              )}

              {/* Hidden audio element for file decoding */}
              <audio
                ref={studioAudioRef}
                onTimeUpdate={() => {
                  if (studioAudioRef.current) {
                    setCurrentTimeMs(Math.round(studioAudioRef.current.currentTime * 1000));
                  }
                }}
              />

              {/* Pane 1: Audio & Metadata Deck */}
              <AudioMetadataDeck
                metadata={studioMetadata}
                onChangeMetadata={handleStudioMetadataChange}
                audioRef={studioAudioRef}
                currentTimeMs={currentTimeMs}
                durationMs={durationMs}
                isPlaying={isPlaying}
                onTogglePlay={handleTogglePlay}
                onSeek={handleSeek}
                playbackRate={playbackRate}
                onChangePlaybackRate={handleChangePlaybackRate}
                onAudioLoaded={(file, totalDur) => {
                  if (studioAudioRef.current) {
                    const objUrl = URL.createObjectURL(file);
                    studioAudioRef.current.src = objUrl;
                    studioAudioRef.current.load();
                  }
                  if (audioEngineRef.current) {
                    audioEngineRef.current.loadAudioFile(file);
                  }
                  setCurrentPlaybackSource('preview');
                  setDurationMs(totalDur);
                  handleStudioMetadataChange({ durationMs: totalDur });
                }}
              />

              {/* Pane 2: Multi-format Syllable Tap-Sync Matrix */}
              <TapSyncMatrix
                lines={studioLines}
                onChangeLines={handleStudioLinesChange}
                currentTimeMs={currentTimeMs}
                durationMs={durationMs}
                onSeek={handleSeek}
                onChangeMetadata={handleStudioMetadataChange}
              />

              {/* Pane 3: Live 60FPS Render Preview & One-Click Publish */}
              <LivePreviewDeck
                metadata={studioMetadata}
                lines={studioLines}
                rawTtml={studioRawTtml}
                currentTimeMs={currentTimeMs}
                onSeek={handleSeek}
                user={user}
                onRequireAuth={() => setIsAuthModalOpen(true)}
              />
            </div>
          </div>
        )}

        {currentView === 'song' && selectedSongForPage && (
          <DedicatedSongView
            song={selectedSongForPage}
            document={songPageDocument}
            currentTimeMs={currentTimeMs}
            durationMs={durationMs}
            isPlaying={isPlaying && (activeSong?.id === selectedSongForPage.id || activeSong?.spotifyId === selectedSongForPage.spotifyId)}
            onTogglePlay={() => {
              if (activeSong?.id === selectedSongForPage.id || activeSong?.spotifyId === selectedSongForPage.spotifyId) {
                handleTogglePlay();
              } else {
                handlePlaySongCard(selectedSongForPage);
              }
            }}
            onSeek={handleSeek}
            isLoadingLyrics={isLoadingSongLyrics}
            onOpenArtist={navigateToArtistPage}
            onOpenContributor={navigateToUserPage}
            onOpenStudio={handleOpenStudioWithTrack}
            onBackToCatalog={() => navigateToView('discover')}
          />
        )}

        {currentView === 'artist' && selectedArtistForPage && (
          <DedicatedArtistView
            artistName={selectedArtistForPage}
            songs={songs}
            onSelectAndPlaySong={handlePlaySongCard}
            onOpenSongPage={navigateToSongPage}
            onOpenStudio={handleOpenStudioWithTrack}
            onBackToCatalog={() => navigateToView('discover')}
          />
        )}

        {currentView === 'profile' && (
          <ProfileView
            user={user}
            profileUsername={selectedUserForPage}
            onUpdateUser={setUser}
            onSignOut={handleSignOut}
            onOpenAuthModal={() => setIsAuthModalOpen(true)}
            onViewTerms={() => navigateToView('legal')}
            spotifyUser={spotifyUser}
            onConnectSpotify={handleConnectSpotify}
            onDisconnectSpotify={handleDisconnectSpotify}
            onSelectAndPlaySong={handlePlaySongCard}
            onOpenSongPage={navigateToSongPage}
            onBackToCatalog={() => navigateToView('discover')}
          />
        )}

        {currentView === 'admin' && (
          <AdminPanel
            user={user}
            onUpdateUser={setUser}
            onSelectAndPlaySong={handlePlaySongCard}
            onOpenStudioWithTrack={(track) => {
              handleOpenStudioWithTrack({
                id: track.id || `track_${Date.now()}`,
                title: track.title,
                artist: track.artist,
                album: 'Single',
                artworkUrl: resolveTrackArtwork({
                  artworkUrl: null,
                  ytmId: track.ytmId,
                  spotifyId: track.spotifyId || track.id,
                }),
                durationMs: track.durationMs || 180000,
                previewUrl: null,
                spotifyId: track.spotifyId || track.id,
                ytmId: track.ytmId,
                source: 'verified',
                isSyllableSynced: false,
                contributor: user?.username || 'Community',
              });
            }}
            onCatalogUpdated={fetchLiveCatalog}
          />
        )}

        {currentView === 'legal' && <LegalDocumentation />}
      </main>

      {/* Universal Footer with Terms of Service, Privacy Policy, and Logo */}
      <footer className="site-footer" style={{ padding: '24px 20px', borderTop: '1px solid #1c1c24', backgroundColor: '#0d0d11', textAlign: 'center' }}>
        <div style={{ maxWidth: 800, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'center' }}>
            <LogoIcon size={18} color="#ffffff" />
            <span style={{ fontSize: 13, fontWeight: 700, color: '#f4f4f6' }}>BruLyrics</span>
          </div>
          <div style={{ display: 'flex', gap: 16, alignItems: 'center', fontSize: 13, color: '#a1a1aa', flexWrap: 'wrap', justifyContent: 'center' }}>
            <button
              type="button"
              onClick={() => navigateToView('legal')}
              style={{ background: 'none', border: 'none', color: '#f4f4f6', cursor: 'pointer', padding: 0, fontSize: 'inherit', textDecoration: 'underline' }}
            >
              Terms of Service
            </button>
            <span style={{ color: '#52525b' }}>•</span>
            <a
              href="https://github.com/heysoybruno099"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: '#4ade80', textDecoration: 'underline' }}
            >
              Privacy Policy
            </a>
            <span style={{ color: '#52525b' }}>•</span>
            <a
              href="https://github.com/heysoybruno099/brus-lyrics"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: '#a1a1aa', textDecoration: 'underline' }}
            >
              Extension Downloads (GitHub)
            </a>
            <span style={{ color: '#52525b' }}>•</span>
            <a
              href="https://discord.gg/aCxGMH8KrN"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: '#a1a1aa', textDecoration: 'underline' }}
            >
              Discord Community
            </a>
            <span style={{ color: '#52525b' }}>•</span>
            <button
              type="button"
              onClick={() => setCurrentView('legal')}
              style={{ background: 'none', border: 'none', color: '#a1a1aa', cursor: 'pointer', padding: 0, fontSize: 'inherit' }}
            >
              DMCA 512 Notice &amp; Takedown
            </button>
          </div>
          <div style={{ fontSize: 11, color: '#71717a' }}>
            International Copyright Safe Harbor • Berne Convention &amp; WIPO WCT Compliant
          </div>
        </div>
      </footer>

      {/* In-Browser Music Player Bar */}
      <MusicPlayerBar
        song={activeSong}
        currentTimeMs={currentTimeMs}
        durationMs={durationMs}
        isPlaying={isPlaying}
        onTogglePlay={handleTogglePlay}
        onSeek={handleSeek}
        volume={volume}
        onChangeVolume={handleChangeVolume}
        playbackRate={playbackRate}
        onChangePlaybackRate={handleChangePlaybackRate}
        onToggleLyricsPopup={() => setIsLyricsPopupOpen((prev) => !prev)}
        isLyricsPopupOpen={isLyricsPopupOpen}
        currentPlaybackSource={currentPlaybackSource}
        isSpotifyConnected={Boolean(spotifyToken)}
        isSpotifyPremium={isSpotifyPremium}
        spotifyUser={spotifyUser}
        onConnectSpotify={handleConnectSpotify}
      />

      {/* Pop-up Lyrics Overlay */}
      <LyricsPopupModal
        isOpen={isLyricsPopupOpen}
        onClose={() => setIsLyricsPopupOpen(false)}
        song={activeSong}
        document={activeDocument}
        currentTimeMs={currentTimeMs}
        durationMs={durationMs}
        isPlaying={isPlaying}
        onTogglePlay={handleTogglePlay}
        onSeek={handleSeek}
        isLoadingLyrics={isLoadingLyrics}
        currentPlaybackSource={currentPlaybackSource}
        isSpotifyPremium={isSpotifyPremium}
        onConnectSpotify={handleConnectSpotify}
        onOpenStudio={handleOpenStudioWithTrack}
      />

      {/* Discord Authentication Modal with Terms Acceptance Pop-up */}
      <DiscordAuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onSuccess={handleAuthSuccess}
        onViewTerms={() => setCurrentView('legal')}
      />
    </div>
  );
};

export default App;
