INSERT INTO songs (id, spotify_id, ytm_id, isrc, title, artist, title_norm, artist_norm, duration_ms, file_path, contributor, is_verified, updated_at)
VALUES (
  'song_los_angeles_azules_la_picosa',
  NULL,
  NULL,
  NULL,
  'La Picosa',
  'Los Angeles Azules',
  'la picosa',
  'los angeles azules',
  163880,
  'database/ttml/los_angeles_azules_la_picosa.ttml',
  'community',
  1,
  '2026-12-19T23:42:55.670Z'
)
ON CONFLICT(id) DO UPDATE SET
  spotify_id=excluded.spotify_id,
  ytm_id=excluded.ytm_id,
  isrc=excluded.isrc,
  title=excluded.title,
  artist=excluded.artist,
  title_norm=excluded.title_norm,
  artist_norm=excluded.artist_norm,
  duration_ms=excluded.duration_ms,
  file_path=excluded.file_path,
  contributor=excluded.contributor,
  is_verified=excluded.is_verified,
  updated_at=excluded.updated_at;
