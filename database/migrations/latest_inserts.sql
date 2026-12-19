INSERT INTO songs (id, spotify_id, ytm_id, isrc, title, artist, title_norm, artist_norm, duration_ms, file_path, contributor, is_verified, updated_at)
VALUES (
  'song_anuel_aa_amanece',
  NULL,
  NULL,
  NULL,
  'Amanece',
  'Anuel AA',
  'amanece',
  'anuel aa',
  186941,
  'database/ttml/anuel_aa_amanece.ttml',
  'community',
  1,
  '2026-12-19T23:38:43.258Z'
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

INSERT INTO songs (id, spotify_id, ytm_id, isrc, title, artist, title_norm, artist_norm, duration_ms, file_path, contributor, is_verified, updated_at)
VALUES (
  'song_clave_especial_rapido_soy',
  NULL,
  NULL,
  NULL,
  'RÁPIDO SOY',
  'Clave Especial',
  'rapido soy',
  'clave especial',
  97170,
  'database/ttml/clave_especial_rapido_soy.ttml',
  'community',
  1,
  '2026-12-19T23:38:43.265Z'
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

INSERT INTO songs (id, spotify_id, ytm_id, isrc, title, artist, title_norm, artist_norm, duration_ms, file_path, contributor, is_verified, updated_at)
VALUES (
  'song_frank_sinatra_my_way_2008_remastered',
  NULL,
  NULL,
  NULL,
  'My Way - 2008 Remastered',
  'Frank Sinatra',
  'my way 2008 remastered',
  'frank sinatra',
  261899,
  'database/ttml/frank_sinatra_my_way_2008_remastered.ttml',
  'community',
  1,
  '2026-12-19T23:38:43.273Z'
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

INSERT INTO songs (id, spotify_id, ytm_id, isrc, title, artist, title_norm, artist_norm, duration_ms, file_path, contributor, is_verified, updated_at)
VALUES (
  'song_frankie_ruiz_tu_con_el',
  NULL,
  NULL,
  NULL,
  'Tú Con Él',
  'Frankie Ruiz',
  'tu con el',
  'frankie ruiz',
  291896,
  'database/ttml/frankie_ruiz_tu_con_el.ttml',
  'community',
  1,
  '2026-12-19T23:38:43.280Z'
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

INSERT INTO songs (id, spotify_id, ytm_id, isrc, title, artist, title_norm, artist_norm, duration_ms, file_path, contributor, is_verified, updated_at)
VALUES (
  'song_hermanos_espinoza_dos_hermanos',
  NULL,
  NULL,
  NULL,
  'DOS HERMANOS',
  'Hermanos Espinoza',
  'dos hermanos',
  'hermanos espinoza',
  231300,
  'database/ttml/hermanos_espinoza_dos_hermanos.ttml',
  'community',
  1,
  '2026-12-19T23:38:43.286Z'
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

INSERT INTO songs (id, spotify_id, ytm_id, isrc, title, artist, title_norm, artist_norm, duration_ms, file_path, contributor, is_verified, updated_at)
VALUES (
  'song_lil_baby_dead_fresh',
  NULL,
  NULL,
  NULL,
  'Dead Fresh',
  'Lil Baby',
  'dead fresh',
  'lil baby',
  143250,
  'database/ttml/lil_baby_dead_fresh.ttml',
  'community',
  1,
  '2026-12-19T23:38:43.293Z'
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

INSERT INTO songs (id, spotify_id, ytm_id, isrc, title, artist, title_norm, artist_norm, duration_ms, file_path, contributor, is_verified, updated_at)
VALUES (
  'song_los_angeles_azules_como_te_voy_a_olvidar',
  NULL,
  NULL,
  NULL,
  'Cómo Te Voy A Olvidar',
  'Los Ángeles Azules',
  'como te voy a olvidar',
  'los angeles azules',
  242020,
  'database/ttml/los_angeles_azules_como_te_voy_a_olvidar.ttml',
  'community',
  1,
  '2026-12-19T23:38:43.301Z'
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

INSERT INTO songs (id, spotify_id, ytm_id, isrc, title, artist, title_norm, artist_norm, duration_ms, file_path, contributor, is_verified, updated_at)
VALUES (
  'song_los_angeles_azules_el_liston_de_tu_pelo',
  NULL,
  NULL,
  NULL,
  'El Listón De Tu Pelo',
  'Los Ángeles Azules',
  'el liston de tu pelo',
  'los angeles azules',
  181134,
  'database/ttml/los_angeles_azules_el_liston_de_tu_pelo.ttml',
  'community',
  1,
  '2026-12-19T23:38:43.307Z'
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

INSERT INTO songs (id, spotify_id, ytm_id, isrc, title, artist, title_norm, artist_norm, duration_ms, file_path, contributor, is_verified, updated_at)
VALUES (
  'song_los_angeles_azules_perdonarte_para_que',
  NULL,
  NULL,
  NULL,
  'Perdonarte, ¿Para Qué?',
  'Los Ángeles Azules',
  'perdonarte para que',
  'los angeles azules',
  178130,
  'database/ttml/los_angeles_azules_perdonarte_para_que.ttml',
  'community',
  1,
  '2026-12-19T23:38:43.314Z'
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

INSERT INTO songs (id, spotify_id, ytm_id, isrc, title, artist, title_norm, artist_norm, duration_ms, file_path, contributor, is_verified, updated_at)
VALUES (
  'song_soda_stereo_de_musica_ligera',
  NULL,
  NULL,
  NULL,
  'De Música Ligera',
  'Soda Stereo',
  'de musica ligera',
  'soda stereo',
  182502,
  'database/ttml/soda_stereo_de_musica_ligera.ttml',
  'community',
  1,
  '2026-12-19T23:38:43.320Z'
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

INSERT INTO songs (id, spotify_id, ytm_id, isrc, title, artist, title_norm, artist_norm, duration_ms, file_path, contributor, is_verified, updated_at)
VALUES (
  'song_the_champs_tequila',
  NULL,
  NULL,
  NULL,
  'Tequila',
  'The Champs',
  'tequila',
  'the champs',
  130307,
  'database/ttml/the_champs_tequila.ttml',
  'community',
  1,
  '2026-12-19T23:38:43.324Z'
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

INSERT INTO songs (id, spotify_id, ytm_id, isrc, title, artist, title_norm, artist_norm, duration_ms, file_path, contributor, is_verified, updated_at)
VALUES (
  'song_the_clash_london_calling',
  NULL,
  NULL,
  NULL,
  'London Calling',
  'The Clash',
  'london calling',
  'the clash',
  203240,
  'database/ttml/the_clash_london_calling.ttml',
  'community',
  1,
  '2026-12-19T23:38:43.329Z'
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

INSERT INTO songs (id, spotify_id, ytm_id, isrc, title, artist, title_norm, artist_norm, duration_ms, file_path, contributor, is_verified, updated_at)
VALUES (
  'song_weezer_across_the_sea',
  NULL,
  NULL,
  NULL,
  'Across The Sea',
  'Weezer',
  'across the sea',
  'weezer',
  263414,
  'database/ttml/weezer_across_the_sea.ttml',
  'community',
  1,
  '2026-12-19T23:38:43.334Z'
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
