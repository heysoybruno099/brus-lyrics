INSERT INTO songs (id, spotify_id, ytm_id, isrc, title, artist, title_norm, artist_norm, duration_ms, file_path, contributor, is_verified, artwork_url, updated_at)
VALUES (
  'song_1JClFT74TYSXlzpagbmj0S',
  '1JClFT74TYSXlzpagbmj0S',
  NULL,
  'USUG10702629',
  'California Love - Original Version',
  '2Pac, Roger, Dr. Dre',
  'california love original version',
  '2pac roger dr dre',
  285026,
  'database/ttml/1JClFT74TYSXlzpagbmj0S.ttml',
  'Bru',
  1,
  'https://i.scdn.co/image/ab67616d0000b273eaea3c8408d2d21c05263d56',
  '2026-11-24T02:17:16.935Z'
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
  artwork_url=excluded.artwork_url,
  updated_at=excluded.updated_at;

INSERT INTO songs (id, spotify_id, ytm_id, isrc, title, artist, title_norm, artist_norm, duration_ms, file_path, contributor, is_verified, artwork_url, updated_at)
VALUES (
  'song_7LRMbd3LEoV5wZJvXT1Lwb',
  '7LRMbd3LEoV5wZJvXT1Lwb',
  NULL,
  'AUAP07600012',
  'T.N.T.',
  'AC/DC',
  't n t',
  'ac dc',
  215096,
  'database/ttml/7LRMbd3LEoV5wZJvXT1Lwb.ttml',
  'Bru',
  1,
  'https://i.scdn.co/image/ab67616d0000b2738c7f355d649e0a3cfcf6fc39',
  '2026-11-24T02:17:17.180Z'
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
  artwork_url=excluded.artwork_url,
  updated_at=excluded.updated_at;

INSERT INTO songs (id, spotify_id, ytm_id, isrc, title, artist, title_norm, artist_norm, duration_ms, file_path, contributor, is_verified, artwork_url, updated_at)
VALUES (
  'song_0oXLSuno5adlHcPzlzs8l6',
  '0oXLSuno5adlHcPzlzs8l6',
  NULL,
  'MXF060400910',
  'Duele El Amor',
  'Aleks Syntek, Ana Torroja',
  'duele el amor',
  'aleks syntek ana torroja',
  275373,
  'database/ttml/0oXLSuno5adlHcPzlzs8l6.ttml',
  'Bru',
  1,
  'https://i.scdn.co/image/ab67616d0000b2732ff95cfe681839038a35b115',
  '2026-11-24T02:17:17.319Z'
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
  artwork_url=excluded.artwork_url,
  updated_at=excluded.updated_at;

INSERT INTO songs (id, spotify_id, ytm_id, isrc, title, artist, title_norm, artist_norm, duration_ms, file_path, contributor, is_verified, artwork_url, updated_at)
VALUES (
  'song_5YH0im36TvDjT5CN2VsHHK',
  '5YH0im36TvDjT5CN2VsHHK',
  NULL,
  'USF120302762',
  'Bandido',
  'Ana Bárbara',
  'bandido',
  'ana barbara',
  179773,
  'database/ttml/5YH0im36TvDjT5CN2VsHHK.ttml',
  'Bru',
  1,
  'https://i.scdn.co/image/ab67616d0000b2738b0849107a1a4c5c4eb10ddf',
  '2026-11-24T02:17:17.457Z'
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
  artwork_url=excluded.artwork_url,
  updated_at=excluded.updated_at;

INSERT INTO songs (id, spotify_id, ytm_id, isrc, title, artist, title_norm, artist_norm, duration_ms, file_path, contributor, is_verified, artwork_url, updated_at)
VALUES (
  'song_0KkIkfsLEJbrcIhYsCL7L5',
  '0KkIkfsLEJbrcIhYsCL7L5',
  NULL,
  'QM6P41952433',
  'China',
  'Anuel AA, Daddy Yankee, KAROL G, Ozuna, J Balvin',
  'china',
  'anuel aa daddy yankee karol g ozuna j balvin',
  301714,
  'database/ttml/0KkIkfsLEJbrcIhYsCL7L5.ttml',
  'Bru',
  1,
  'https://i.scdn.co/image/ab67616d0000b2733cb695bfc1246bdf66161fce',
  '2026-11-24T02:17:17.607Z'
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
  artwork_url=excluded.artwork_url,
  updated_at=excluded.updated_at;

INSERT INTO songs (id, spotify_id, ytm_id, isrc, title, artist, title_norm, artist_norm, duration_ms, file_path, contributor, is_verified, artwork_url, updated_at)
VALUES (
  'song_4MjDJD8cW7iVeWInc2Bdyj',
  '4MjDJD8cW7iVeWInc2Bdyj',
  NULL,
  'QMFME2364182',
  'MONACO',
  'Bad Bunny',
  'monaco',
  'bad bunny',
  267194,
  'database/ttml/4MjDJD8cW7iVeWInc2Bdyj.ttml',
  'Bru',
  1,
  'https://i.scdn.co/image/ab67616d0000b2732ea1f035463d11e1fc3b193d',
  '2026-11-24T02:17:17.955Z'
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
  artwork_url=excluded.artwork_url,
  updated_at=excluded.updated_at;

INSERT INTO songs (id, spotify_id, ytm_id, isrc, title, artist, title_norm, artist_norm, duration_ms, file_path, contributor, is_verified, artwork_url, updated_at)
VALUES (
  'song_35wvL50xvKpCHEJPxLOLPI',
  '35wvL50xvKpCHEJPxLOLPI',
  NULL,
  'QM7281884729',
  'Si Estuviésemos Juntos',
  'Bad Bunny',
  'si estuviesemos juntos',
  'bad bunny',
  169247,
  'database/ttml/35wvL50xvKpCHEJPxLOLPI.ttml',
  'Bru',
  1,
  'https://i.scdn.co/image/ab67616d0000b273519266cd05491a5b5bc22d1e',
  '2026-11-24T02:17:18.104Z'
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
  artwork_url=excluded.artwork_url,
  updated_at=excluded.updated_at;

INSERT INTO songs (id, spotify_id, ytm_id, isrc, title, artist, title_norm, artist_norm, duration_ms, file_path, contributor, is_verified, artwork_url, updated_at)
VALUES (
  'song_3k3NWokhRRkEPhCzPmV8TW',
  '3k3NWokhRRkEPhCzPmV8TW',
  NULL,
  'QM6MZ2214888',
  'Ojitos Lindos',
  'Bad Bunny, Bomba Estéreo',
  'ojitos lindos',
  'bad bunny bomba estereo',
  258298,
  'database/ttml/3k3NWokhRRkEPhCzPmV8TW.ttml',
  'Bru',
  1,
  'https://i.scdn.co/image/ab67616d0000b27349d694203245f241a1bcaa72',
  '2026-11-24T02:17:18.261Z'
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
  artwork_url=excluded.artwork_url,
  updated_at=excluded.updated_at;

INSERT INTO songs (id, spotify_id, ytm_id, isrc, title, artist, title_norm, artist_norm, duration_ms, file_path, contributor, is_verified, artwork_url, updated_at)
VALUES (
  'song_1khmgu0pveJbkbpbkyvcQv',
  '1khmgu0pveJbkbpbkyvcQv',
  NULL,
  'QM7281884731',
  'La Romana',
  'Bad Bunny, El Alfa',
  'la romana',
  'bad bunny el alfa',
  300579,
  'database/ttml/1khmgu0pveJbkbpbkyvcQv.ttml',
  'Bru',
  1,
  'https://i.scdn.co/image/ab67616d0000b273519266cd05491a5b5bc22d1e',
  '2026-11-24T02:17:18.473Z'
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
  artwork_url=excluded.artwork_url,
  updated_at=excluded.updated_at;

INSERT INTO songs (id, spotify_id, ytm_id, isrc, title, artist, title_norm, artist_norm, duration_ms, file_path, contributor, is_verified, artwork_url, updated_at)
VALUES (
  'song_7d6yK8v8J484SWH5prIQiE',
  '7d6yK8v8J484SWH5prIQiE',
  NULL,
  'QMFMF2447060',
  'VeLDÁ',
  'Bad Bunny, Omar Courtz, Dei V',
  'velda',
  'bad bunny omar courtz dei v',
  235336,
  'database/ttml/7d6yK8v8J484SWH5prIQiE.ttml',
  'Bru',
  1,
  'https://i.scdn.co/image/ab67616d0000b273bbd45c8d36e0e045ef640411',
  '2026-11-24T02:17:18.652Z'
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
  artwork_url=excluded.artwork_url,
  updated_at=excluded.updated_at;

INSERT INTO songs (id, spotify_id, ytm_id, isrc, title, artist, title_norm, artist_norm, duration_ms, file_path, contributor, is_verified, artwork_url, updated_at)
VALUES (
  'song_0aVQuMXhuSBbdychCqu4LS',
  '0aVQuMXhuSBbdychCqu4LS',
  NULL,
  'USASN1501872',
  'Japon',
  'Calle 13',
  'japon',
  'calle 13',
  236626,
  'database/ttml/0aVQuMXhuSBbdychCqu4LS.ttml',
  'Bru',
  1,
  'https://i.scdn.co/image/ab67616d0000b27344614bf0f5fcb690234b8ac9',
  '2026-11-24T02:17:18.830Z'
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
  artwork_url=excluded.artwork_url,
  updated_at=excluded.updated_at;

INSERT INTO songs (id, spotify_id, ytm_id, isrc, title, artist, title_norm, artist_norm, duration_ms, file_path, contributor, is_verified, artwork_url, updated_at)
VALUES (
  'song_1SShxVVBeZBCY7WddnksPz',
  '1SShxVVBeZBCY7WddnksPz',
  NULL,
  'USIR20200561',
  'Gypsy Woman (She''s Homeless) (La Da Dee La Da Da) - Basement Boy Strip To The Bone Mix',
  'Crystal Waters, The Basement Boys',
  'gypsy woman shes homeless la da dee la da da basement boy strip to the bone mix',
  'crystal waters the basement boys',
  451826,
  'database/ttml/1SShxVVBeZBCY7WddnksPz.ttml',
  'Bru',
  1,
  'https://i.scdn.co/image/ab67616d0000b273cb8b730e1ee1f92121480cf5',
  '2026-11-24T02:17:18.938Z'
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
  artwork_url=excluded.artwork_url,
  updated_at=excluded.updated_at;

INSERT INTO songs (id, spotify_id, ytm_id, isrc, title, artist, title_norm, artist_norm, duration_ms, file_path, contributor, is_verified, artwork_url, updated_at)
VALUES (
  'song_3pDhN3qB33AOPhQEkUCaWt',
  '3pDhN3qB33AOPhQEkUCaWt',
  NULL,
  'USNPD1200128',
  'Limbo',
  'Daddy Yankee',
  'limbo',
  'daddy yankee',
  224693,
  'database/ttml/3pDhN3qB33AOPhQEkUCaWt.ttml',
  'Bru',
  1,
  'https://i.scdn.co/image/ab67616d0000b27329866617908a958f41917d76',
  '2026-11-24T02:17:19.194Z'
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
  artwork_url=excluded.artwork_url,
  updated_at=excluded.updated_at;

INSERT INTO songs (id, spotify_id, ytm_id, isrc, title, artist, title_norm, artist_norm, duration_ms, file_path, contributor, is_verified, artwork_url, updated_at)
VALUES (
  'song_7uUYUy2qLfev9ppNvFBHpX',
  '7uUYUy2qLfev9ppNvFBHpX',
  NULL,
  'USNPD1200030',
  'Pasarela',
  'Daddy Yankee',
  'pasarela',
  'daddy yankee',
  193626,
  'database/ttml/7uUYUy2qLfev9ppNvFBHpX.ttml',
  'Bru',
  1,
  'https://i.scdn.co/image/ab67616d0000b27329866617908a958f41917d76',
  '2026-11-24T02:17:19.325Z'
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
  artwork_url=excluded.artwork_url,
  updated_at=excluded.updated_at;

INSERT INTO songs (id, spotify_id, ytm_id, isrc, title, artist, title_norm, artist_norm, duration_ms, file_path, contributor, is_verified, artwork_url, updated_at)
VALUES (
  'song_4oszEynvptxyPHltbggBqP',
  '4oszEynvptxyPHltbggBqP',
  NULL,
  'QM7281715472',
  'Yamilette',
  'Daddy Yankee',
  'yamilette',
  'daddy yankee',
  98066,
  'database/ttml/4oszEynvptxyPHltbggBqP.ttml',
  'Bru',
  1,
  'https://i.scdn.co/image/ab67616d0000b273b7b93e3343f9e4b2d91c2204',
  '2026-11-24T02:17:19.432Z'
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
  artwork_url=excluded.artwork_url,
  updated_at=excluded.updated_at;

INSERT INTO songs (id, spotify_id, ytm_id, isrc, title, artist, title_norm, artist_norm, duration_ms, file_path, contributor, is_verified, artwork_url, updated_at)
VALUES (
  'song_2od5sSNb5SsiYvlfsdx3UK',
  '2od5sSNb5SsiYvlfsdx3UK',
  NULL,
  'TCADW1850820',
  'Toco Toco To',
  'Dixson Waz',
  'toco toco to',
  'dixson waz',
  181557,
  'database/ttml/2od5sSNb5SsiYvlfsdx3UK.ttml',
  'Bru',
  1,
  'https://i.scdn.co/image/ab67616d0000b27342e1be22835a725e0ab8036b',
  '2026-11-24T02:17:19.573Z'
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
  artwork_url=excluded.artwork_url,
  updated_at=excluded.updated_at;

INSERT INTO songs (id, spotify_id, ytm_id, isrc, title, artist, title_norm, artist_norm, duration_ms, file_path, contributor, is_verified, artwork_url, updated_at)
VALUES (
  'song_0UV5zxRMz6AO4ZwUOZNIKI',
  '0UV5zxRMz6AO4ZwUOZNIKI',
  NULL,
  'USEP40937005',
  'Where''d All the Time Go?',
  'Dr. Dog',
  'whered all the time go',
  'dr dog',
  234800,
  'database/ttml/0UV5zxRMz6AO4ZwUOZNIKI.ttml',
  'Bru',
  1,
  'https://i.scdn.co/image/ab67616d0000b2730478062bc04df0947d232fcb',
  '2026-11-24T02:17:19.683Z'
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
  artwork_url=excluded.artwork_url,
  updated_at=excluded.updated_at;

INSERT INTO songs (id, spotify_id, ytm_id, isrc, title, artist, title_norm, artist_norm, duration_ms, file_path, contributor, is_verified, artwork_url, updated_at)
VALUES (
  'song_1jD48pmiHMSVHHPzKLi4P3',
  '1jD48pmiHMSVHHPzKLi4P3',
  NULL,
  'US3Z40407759',
  'Tu Eres Ajena',
  'Eddy Herrera',
  'tu eres ajena',
  'eddy herrera',
  293106,
  'database/ttml/1jD48pmiHMSVHHPzKLi4P3.ttml',
  'Bru',
  1,
  'https://i.scdn.co/image/ab67616d0000b27301f87b543398568f978c7ea5',
  '2026-11-24T02:17:19.795Z'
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
  artwork_url=excluded.artwork_url,
  updated_at=excluded.updated_at;

INSERT INTO songs (id, spotify_id, ytm_id, isrc, title, artist, title_norm, artist_norm, duration_ms, file_path, contributor, is_verified, artwork_url, updated_at)
VALUES (
  'song_35LdDKNMwvKftENaj1WIwF',
  '35LdDKNMwvKftENaj1WIwF',
  NULL,
  'ARF111200009',
  'Enamorado tuyo',
  'El Cuarteto De Nos',
  'enamorado tuyo',
  'el cuarteto de nos',
  259680,
  'database/ttml/35LdDKNMwvKftENaj1WIwF.ttml',
  'Bru',
  1,
  'https://i.scdn.co/image/ab67616d0000b273e32b600cf149063d811341e3',
  '2026-11-24T02:17:19.907Z'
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
  artwork_url=excluded.artwork_url,
  updated_at=excluded.updated_at;

INSERT INTO songs (id, spotify_id, ytm_id, isrc, title, artist, title_norm, artist_norm, duration_ms, file_path, contributor, is_verified, artwork_url, updated_at)
VALUES (
  'song_4CLkDJ4xLqkV4Vt2vPOny1',
  '4CLkDJ4xLqkV4Vt2vPOny1',
  NULL,
  'FRX281923641',
  'Palabra de Hombre',
  'El Fantasma',
  'palabra de hombre',
  'el fantasma',
  196099,
  'database/ttml/4CLkDJ4xLqkV4Vt2vPOny1.ttml',
  'Bru',
  1,
  'https://i.scdn.co/image/ab67616d0000b273ee7f6a0774f314bcd7a2b9a5',
  '2026-11-24T02:17:20.012Z'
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
  artwork_url=excluded.artwork_url,
  updated_at=excluded.updated_at;

INSERT INTO songs (id, spotify_id, ytm_id, isrc, title, artist, title_norm, artist_norm, duration_ms, file_path, contributor, is_verified, artwork_url, updated_at)
VALUES (
  'song_3hpm0fTeSqlhJbnqAgaLZs',
  '3hpm0fTeSqlhJbnqAgaLZs',
  NULL,
  'QZ9QQ2500158',
  'Marlboro Rojo',
  'Fuerza Regida',
  'marlboro rojo',
  'fuerza regida',
  184173,
  'database/ttml/3hpm0fTeSqlhJbnqAgaLZs.ttml',
  'Bru',
  1,
  'https://i.scdn.co/image/ab67616d0000b273a2e90fbdec84b25e46573469',
  '2026-11-24T02:17:20.121Z'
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
  artwork_url=excluded.artwork_url,
  updated_at=excluded.updated_at;

INSERT INTO songs (id, spotify_id, ytm_id, isrc, title, artist, title_norm, artist_norm, duration_ms, file_path, contributor, is_verified, artwork_url, updated_at)
VALUES (
  'song_5D0N7a6vursEiO2jAC7dAF',
  '5D0N7a6vursEiO2jAC7dAF',
  NULL,
  'QZ9QQ2400126',
  'OYE',
  'Fuerza Regida',
  'oye',
  'fuerza regida',
  161164,
  'database/ttml/5D0N7a6vursEiO2jAC7dAF.ttml',
  'Bru',
  1,
  'https://i.scdn.co/image/ab67616d0000b273fa46f306883d98d129163e09',
  '2026-11-24T02:17:20.215Z'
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
  artwork_url=excluded.artwork_url,
  updated_at=excluded.updated_at;

INSERT INTO songs (id, spotify_id, ytm_id, isrc, title, artist, title_norm, artist_norm, duration_ms, file_path, contributor, is_verified, artwork_url, updated_at)
VALUES (
  'song_6VDw2mGBIa4csypjOhS6JT',
  '6VDw2mGBIa4csypjOhS6JT',
  NULL,
  'USAT22607218',
  'Suzuki (from GTAVI: The Album)',
  'Fuerza Regida, Grand Theft Auto VI',
  'suzuki from gtavi the album',
  'fuerza regida grand theft auto vi',
  111655,
  'database/ttml/6VDw2mGBIa4csypjOhS6JT.ttml',
  'Bru',
  1,
  'https://i.scdn.co/image/ab67616d0000b27380028ec6e7fb8f21fb3ba153',
  '2026-11-24T02:17:20.342Z'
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
  artwork_url=excluded.artwork_url,
  updated_at=excluded.updated_at;

INSERT INTO songs (id, spotify_id, ytm_id, isrc, title, artist, title_norm, artist_norm, duration_ms, file_path, contributor, is_verified, artwork_url, updated_at)
VALUES (
  'song_1zgXPTS9D3SXZIIf6Zzvs5',
  '1zgXPTS9D3SXZIIf6Zzvs5',
  NULL,
  'QZHN72212529',
  'NO SE VA - En Vivo',
  'Grupo Frontera',
  'no se va en vivo',
  'grupo frontera',
  193816,
  'database/ttml/1zgXPTS9D3SXZIIf6Zzvs5.ttml',
  'Bru',
  1,
  'https://i.scdn.co/image/ab67616d0000b27385970fcddb682441dfa7bcf7',
  '2026-11-24T02:17:20.569Z'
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
  artwork_url=excluded.artwork_url,
  updated_at=excluded.updated_at;

INSERT INTO songs (id, spotify_id, ytm_id, isrc, title, artist, title_norm, artist_norm, duration_ms, file_path, contributor, is_verified, artwork_url, updated_at)
VALUES (
  'song_51Awtxah1bdEZCnUP3i70E',
  '51Awtxah1bdEZCnUP3i70E',
  NULL,
  'QM6N22311285',
  'un x100to',
  'Grupo Frontera, Bad Bunny',
  'un x100to',
  'grupo frontera bad bunny',
  194563,
  'database/ttml/51Awtxah1bdEZCnUP3i70E.ttml',
  'Bru',
  1,
  'https://i.scdn.co/image/ab67616d0000b27385970fcddb682441dfa7bcf7',
  '2026-11-24T02:17:20.702Z'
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
  artwork_url=excluded.artwork_url,
  updated_at=excluded.updated_at;

INSERT INTO songs (id, spotify_id, ytm_id, isrc, title, artist, title_norm, artist_norm, duration_ms, file_path, contributor, is_verified, artwork_url, updated_at)
VALUES (
  'song_1Wrzhfa5bNlqvsnCztz190',
  '1Wrzhfa5bNlqvsnCztz190',
  NULL,
  'ES5018572005',
  'Devuélveme a mi chica',
  'Hombres G',
  'devuelveme a mi chica',
  'hombres g',
  194080,
  'database/ttml/1Wrzhfa5bNlqvsnCztz190.ttml',
  'Bru',
  1,
  'https://i.scdn.co/image/ab67616d0000b273818ccaf9e08020dc14421bfa',
  '2026-11-24T02:17:20.841Z'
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
  artwork_url=excluded.artwork_url,
  updated_at=excluded.updated_at;

INSERT INTO songs (id, spotify_id, ytm_id, isrc, title, artist, title_norm, artist_norm, duration_ms, file_path, contributor, is_verified, artwork_url, updated_at)
VALUES (
  'song_7L93GESzq43UkKUt5FsOCq',
  '7L93GESzq43UkKUt5FsOCq',
  NULL,
  'USTB12100088',
  'Jump Around - 30 Years Remaster',
  'House Of Pain',
  'jump around 30 years remaster',
  'house of pain',
  218546,
  'database/ttml/7L93GESzq43UkKUt5FsOCq.ttml',
  'Bru',
  1,
  'https://i.scdn.co/image/ab67616d0000b27379606c79fde418c0bc458abb',
  '2026-11-24T02:17:20.953Z'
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
  artwork_url=excluded.artwork_url,
  updated_at=excluded.updated_at;

INSERT INTO songs (id, spotify_id, ytm_id, isrc, title, artist, title_norm, artist_norm, duration_ms, file_path, contributor, is_verified, artwork_url, updated_at)
VALUES (
  'song_0STIV4K7EZkp2YHAyyu5em',
  '0STIV4K7EZkp2YHAyyu5em',
  NULL,
  'USA2P2347174',
  'Bad Boys',
  'Inner Circle',
  'bad boys',
  'inner circle',
  231266,
  'database/ttml/0STIV4K7EZkp2YHAyyu5em.ttml',
  'Bru',
  1,
  'https://i.scdn.co/image/ab67616d0000b2739d17f31f7b76ad8ec88a4417',
  '2026-11-24T02:17:21.062Z'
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
  artwork_url=excluded.artwork_url,
  updated_at=excluded.updated_at;

INSERT INTO songs (id, spotify_id, ytm_id, isrc, title, artist, title_norm, artist_norm, duration_ms, file_path, contributor, is_verified, artwork_url, updated_at)
VALUES (
  'song_6nIGMTqiL0cZYyNa8gzj0e',
  '6nIGMTqiL0cZYyNa8gzj0e',
  NULL,
  'USL4Q2071965',
  'Hadal Ahbek',
  'Issam Alnajjar',
  'hadal ahbek',
  'issam alnajjar',
  209684,
  'database/ttml/6nIGMTqiL0cZYyNa8gzj0e.ttml',
  'Bru',
  1,
  'https://i.scdn.co/image/ab67616d0000b2736a3d8ea6ea930c3307996b5b',
  '2026-11-24T02:17:21.167Z'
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
  artwork_url=excluded.artwork_url,
  updated_at=excluded.updated_at;

INSERT INTO songs (id, spotify_id, ytm_id, isrc, title, artist, title_norm, artist_norm, duration_ms, file_path, contributor, is_verified, artwork_url, updated_at)
VALUES (
  'song_4VWKUO1My9MfRecR5ftRkr',
  '4VWKUO1My9MfRecR5ftRkr',
  NULL,
  'QZ7HP2400100',
  'Rey Sin Reina',
  'Julión Álvarez y su Norteño Banda',
  'rey sin reina',
  'julion alvarez y su norteno banda',
  150523,
  'database/ttml/4VWKUO1My9MfRecR5ftRkr.ttml',
  'Bru',
  1,
  'https://i.scdn.co/image/ab67616d0000b2734393b55791231c7a98e055d5',
  '2026-11-24T02:17:21.298Z'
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
  artwork_url=excluded.artwork_url,
  updated_at=excluded.updated_at;

INSERT INTO songs (id, spotify_id, ytm_id, isrc, title, artist, title_norm, artist_norm, duration_ms, file_path, contributor, is_verified, artwork_url, updated_at)
VALUES (
  'song_5SkRLpaGtvYPhw02vZhQQ9',
  '5SkRLpaGtvYPhw02vZhQQ9',
  NULL,
  'USDJ20301703',
  'All Falls Down',
  'Kanye West, Syleena Johnson',
  'all falls down',
  'kanye west syleena johnson',
  223506,
  'database/ttml/5SkRLpaGtvYPhw02vZhQQ9.ttml',
  'Bru',
  1,
  'https://i.scdn.co/image/ab67616d0000b27325b055377757b3cdd6f26b78',
  '2026-11-24T02:17:21.409Z'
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
  artwork_url=excluded.artwork_url,
  updated_at=excluded.updated_at;

INSERT INTO songs (id, spotify_id, ytm_id, isrc, title, artist, title_norm, artist_norm, duration_ms, file_path, contributor, is_verified, artwork_url, updated_at)
VALUES (
  'song_3YB6nCSuFqNiqOvPtAPK9X',
  '3YB6nCSuFqNiqOvPtAPK9X',
  NULL,
  'DED169500047',
  'Be My Lover',
  'La Bouche',
  'be my lover',
  'la bouche',
  241133,
  'database/ttml/3YB6nCSuFqNiqOvPtAPK9X.ttml',
  'Bru',
  1,
  'https://i.scdn.co/image/ab67616d0000b273d4c3788166b9c4de0921f6b0',
  '2026-11-24T02:17:21.517Z'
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
  artwork_url=excluded.artwork_url,
  updated_at=excluded.updated_at;

INSERT INTO songs (id, spotify_id, ytm_id, isrc, title, artist, title_norm, artist_norm, duration_ms, file_path, contributor, is_verified, artwork_url, updated_at)
VALUES (
  'song_0uMMLry3hzWGn3q3loqMkm',
  '0uMMLry3hzWGn3q3loqMkm',
  NULL,
  'USRH10802794',
  'La Bamba',
  'Los Lobos',
  'la bamba',
  'los lobos',
  174186,
  'database/ttml/0uMMLry3hzWGn3q3loqMkm.ttml',
  'Bru',
  1,
  'https://i.scdn.co/image/ab67616d0000b2736e0591ce6c529488ab3cf862',
  '2026-11-24T02:17:21.652Z'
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
  artwork_url=excluded.artwork_url,
  updated_at=excluded.updated_at;

INSERT INTO songs (id, spotify_id, ytm_id, isrc, title, artist, title_norm, artist_norm, duration_ms, file_path, contributor, is_verified, artwork_url, updated_at)
VALUES (
  'song_4oR2kX5BI50GBnQGRdRRsM',
  '4oR2kX5BI50GBnQGRdRRsM',
  NULL,
  'CLBB29000006',
  'Estrechez De Corazón',
  'Los Prisioneros',
  'estrechez de corazon',
  'los prisioneros',
  298226,
  'database/ttml/4oR2kX5BI50GBnQGRdRRsM.ttml',
  'Bru',
  1,
  'https://i.scdn.co/image/ab67616d0000b273c5246f80d22d902d0be31cbf',
  '2026-11-24T02:17:21.761Z'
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
  artwork_url=excluded.artwork_url,
  updated_at=excluded.updated_at;

INSERT INTO songs (id, spotify_id, ytm_id, isrc, title, artist, title_norm, artist_norm, duration_ms, file_path, contributor, is_verified, artwork_url, updated_at)
VALUES (
  'song_2dXsILW8gzkosqleHAvl0v',
  '2dXsILW8gzkosqleHAvl0v',
  NULL,
  'QMKHM1600096',
  'For Whom The Bell Tolls - Remastered',
  'Metallica',
  'for whom the bell tolls',
  'metallica',
  309973,
  'database/ttml/2dXsILW8gzkosqleHAvl0v.ttml',
  'Bru',
  1,
  'https://i.scdn.co/image/ab67616d0000b2739ad3e9959f48d513886b8933',
  '2026-11-24T02:17:21.875Z'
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
  artwork_url=excluded.artwork_url,
  updated_at=excluded.updated_at;

INSERT INTO songs (id, spotify_id, ytm_id, isrc, title, artist, title_norm, artist_norm, duration_ms, file_path, contributor, is_verified, artwork_url, updated_at)
VALUES (
  'song_4cgjA7B4fJBHyB9Ya2bu0t',
  '4cgjA7B4fJBHyB9Ya2bu0t',
  NULL,
  'USSM19902992',
  'Human Nature',
  'Michael Jackson',
  'human nature',
  'michael jackson',
  245837,
  'database/ttml/4cgjA7B4fJBHyB9Ya2bu0t.ttml',
  'Bru',
  1,
  'https://i.scdn.co/image/ab67616d0000b27332a7d87248d1b75463483df5',
  '2026-11-24T02:17:22.206Z'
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
  artwork_url=excluded.artwork_url,
  updated_at=excluded.updated_at;

INSERT INTO songs (id, spotify_id, ytm_id, isrc, title, artist, title_norm, artist_norm, duration_ms, file_path, contributor, is_verified, artwork_url, updated_at)
VALUES (
  'song_0ARK753YaiJbpLUk7z5yIM',
  '0ARK753YaiJbpLUk7z5yIM',
  NULL,
  'USUR10200370',
  'Dilemma',
  'Nelly, Kelly Rowland',
  'dilemma',
  'nelly kelly rowland',
  289160,
  'database/ttml/0ARK753YaiJbpLUk7z5yIM.ttml',
  'Bru',
  1,
  'https://i.scdn.co/image/ab67616d0000b273a8b9f97b9ea065b9a857e93f',
  '2026-11-24T02:17:22.338Z'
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
  artwork_url=excluded.artwork_url,
  updated_at=excluded.updated_at;

INSERT INTO songs (id, spotify_id, ytm_id, isrc, title, artist, title_norm, artist_norm, duration_ms, file_path, contributor, is_verified, artwork_url, updated_at)
VALUES (
  'song_0eu4C55hL6x29mmeAjytzC',
  '0eu4C55hL6x29mmeAjytzC',
  NULL,
  'USAT22007153',
  'Life Goes On',
  'Oliver Tree',
  'life goes on',
  'oliver tree',
  161803,
  'database/ttml/0eu4C55hL6x29mmeAjytzC.ttml',
  'Bru',
  1,
  'https://i.scdn.co/image/ab67616d0000b273bf118f32a37c18511647b54a',
  '2026-11-24T02:17:22.463Z'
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
  artwork_url=excluded.artwork_url,
  updated_at=excluded.updated_at;

INSERT INTO songs (id, spotify_id, ytm_id, isrc, title, artist, title_norm, artist_norm, duration_ms, file_path, contributor, is_verified, artwork_url, updated_at)
VALUES (
  'song_0Pr05tDGNCf4f8Fe8ubSJ4',
  '0Pr05tDGNCf4f8Fe8ubSJ4',
  NULL,
  'QMFME1528191',
  'Abusadora',
  'Oro Solido',
  'abusadora',
  'oro solido',
  279893,
  'database/ttml/0Pr05tDGNCf4f8Fe8ubSJ4.ttml',
  'Bru',
  1,
  'https://i.scdn.co/image/ab67616d0000b273c89b6348c1b7f7a08aa8256d',
  '2026-11-24T02:17:22.634Z'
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
  artwork_url=excluded.artwork_url,
  updated_at=excluded.updated_at;

INSERT INTO songs (id, spotify_id, ytm_id, isrc, title, artist, title_norm, artist_norm, duration_ms, file_path, contributor, is_verified, artwork_url, updated_at)
VALUES (
  'song_2PpruBYCo4H7WOBJ7Q2EwM',
  '2PpruBYCo4H7WOBJ7Q2EwM',
  NULL,
  'USAR10300924',
  'Hey Ya!',
  'Outkast',
  'hey ya',
  'outkast',
  235213,
  'database/ttml/2PpruBYCo4H7WOBJ7Q2EwM.ttml',
  'Bru',
  1,
  'https://i.scdn.co/image/ab67616d0000b2736e88eb6508fd94cd1b745ce2',
  '2026-11-24T02:17:22.781Z'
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
  artwork_url=excluded.artwork_url,
  updated_at=excluded.updated_at;

INSERT INTO songs (id, spotify_id, ytm_id, isrc, title, artist, title_norm, artist_norm, duration_ms, file_path, contributor, is_verified, artwork_url, updated_at)
VALUES (
  'song_136BeIIoBGrrU9fI1jbcDR',
  '136BeIIoBGrrU9fI1jbcDR',
  NULL,
  'QMFMG2586999',
  'daño',
  'Peso Pluma, Tito Double P',
  'dano',
  'peso pluma tito double p',
  197007,
  'database/ttml/136BeIIoBGrrU9fI1jbcDR.ttml',
  'Bru',
  1,
  'https://i.scdn.co/image/ab67616d0000b273a9e6a250ea86a8f387873ef9',
  '2026-11-24T02:17:22.878Z'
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
  artwork_url=excluded.artwork_url,
  updated_at=excluded.updated_at;

INSERT INTO songs (id, spotify_id, ytm_id, isrc, title, artist, title_norm, artist_norm, duration_ms, file_path, contributor, is_verified, artwork_url, updated_at)
VALUES (
  'song_500h8jAdr7LvzzXlm1qxtK',
  '500h8jAdr7LvzzXlm1qxtK',
  NULL,
  'GBAYE7400052',
  'Magic',
  'Pilot',
  'magic',
  'pilot',
  186333,
  'database/ttml/500h8jAdr7LvzzXlm1qxtK.ttml',
  'Bru',
  1,
  'https://i.scdn.co/image/ab67616d0000b273899723466c43d2fe91244f52',
  '2026-11-24T02:17:23.010Z'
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
  artwork_url=excluded.artwork_url,
  updated_at=excluded.updated_at;

INSERT INTO songs (id, spotify_id, ytm_id, isrc, title, artist, title_norm, artist_norm, duration_ms, file_path, contributor, is_verified, artwork_url, updated_at)
VALUES (
  'song_6mmPpaltUZK7xjNlBPQQ0p',
  '6mmPpaltUZK7xjNlBPQQ0p',
  NULL,
  'USSD12100779',
  'Desesperados',
  'Rauw Alejandro, Chencho Corleone',
  'desesperados',
  'rauw alejandro chencho corleone',
  224996,
  'database/ttml/6mmPpaltUZK7xjNlBPQQ0p.ttml',
  'Bru',
  1,
  'https://i.scdn.co/image/ab67616d0000b273f793c0c53727d8c5c950f809',
  '2026-11-24T02:17:23.141Z'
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
  artwork_url=excluded.artwork_url,
  updated_at=excluded.updated_at;

INSERT INTO songs (id, spotify_id, ytm_id, isrc, title, artist, title_norm, artist_norm, duration_ms, file_path, contributor, is_verified, artwork_url, updated_at)
VALUES (
  'song_59uqWPaagd0khPaauWM2lU',
  '59uqWPaagd0khPaauWM2lU',
  NULL,
  'USAR19900037',
  'Corazon Espinado (feat. Mana)',
  'Santana, Maná',
  'corazon espinado',
  'santana mana',
  274773,
  'database/ttml/59uqWPaagd0khPaauWM2lU.ttml',
  'Bru',
  1,
  'https://i.scdn.co/image/ab67616d0000b27305517e4e2defded1e818d3d0',
  '2026-11-24T02:17:23.254Z'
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
  artwork_url=excluded.artwork_url,
  updated_at=excluded.updated_at;

INSERT INTO songs (id, spotify_id, ytm_id, isrc, title, artist, title_norm, artist_norm, duration_ms, file_path, contributor, is_verified, artwork_url, updated_at)
VALUES (
  'song_0WoFs3EdGOx58yX5BtXvOa',
  '0WoFs3EdGOx58yX5BtXvOa',
  NULL,
  'USSM10100176',
  'Your Love',
  'The Outfield',
  'your love',
  'the outfield',
  223458,
  'database/ttml/0WoFs3EdGOx58yX5BtXvOa.ttml',
  'Bru',
  1,
  'https://i.scdn.co/image/ab67616d0000b273ffaeb2f6c1acc0ed7180929a',
  '2026-11-24T02:17:23.399Z'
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
  artwork_url=excluded.artwork_url,
  updated_at=excluded.updated_at;

INSERT INTO songs (id, spotify_id, ytm_id, isrc, title, artist, title_norm, artist_norm, duration_ms, file_path, contributor, is_verified, artwork_url, updated_at)
VALUES (
  'song_5qWf1WJSGYDCdRQSCdE9Wg',
  '5qWf1WJSGYDCdRQSCdE9Wg',
  NULL,
  'QM4TW2635665',
  'ENTRE TU Y YO',
  'Tito Double P',
  'entre tu y yo',
  'tito double p',
  221354,
  'database/ttml/5qWf1WJSGYDCdRQSCdE9Wg.ttml',
  'Bru',
  1,
  'https://i.scdn.co/image/ab67616d0000b273241192f9c6eff16d211e814e',
  '2026-11-24T02:17:23.628Z'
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
  artwork_url=excluded.artwork_url,
  updated_at=excluded.updated_at;

INSERT INTO songs (id, spotify_id, ytm_id, isrc, title, artist, title_norm, artist_norm, duration_ms, file_path, contributor, is_verified, artwork_url, updated_at)
VALUES (
  'song_2FDFz5TuYlpP180AUicAcl',
  '2FDFz5TuYlpP180AUicAcl',
  NULL,
  'MXF149000149',
  'Acá Entre Nos',
  'Vicente Fernández',
  'aca entre nos',
  'vicente fernandez',
  195373,
  'database/ttml/2FDFz5TuYlpP180AUicAcl.ttml',
  'Bru',
  1,
  'https://i.scdn.co/image/ab67616d0000b273e940b0d2b028348c96ec0b94',
  '2026-11-24T02:17:23.725Z'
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
  artwork_url=excluded.artwork_url,
  updated_at=excluded.updated_at;

INSERT INTO songs (id, spotify_id, ytm_id, isrc, title, artist, title_norm, artist_norm, duration_ms, file_path, contributor, is_verified, artwork_url, updated_at)
VALUES (
  'song_6u6kH7V7Tx5xDJtF82vVw0',
  '6u6kH7V7Tx5xDJtF82vVw0',
  NULL,
  'MXF010700413',
  'Estos Celos',
  'Vicente Fernández',
  'estos celos',
  'vicente fernandez',
  190226,
  'database/ttml/6u6kH7V7Tx5xDJtF82vVw0.ttml',
  'Bru',
  1,
  'https://i.scdn.co/image/ab67616d0000b2736007f6cc186f038776e7a410',
  '2026-11-24T02:17:23.842Z'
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
  artwork_url=excluded.artwork_url,
  updated_at=excluded.updated_at;

INSERT INTO songs (id, spotify_id, ytm_id, isrc, title, artist, title_norm, artist_norm, duration_ms, file_path, contributor, is_verified, artwork_url, updated_at)
VALUES (
  'song_6UN6W5tj0qrMYV8N9MQMJC',
  '6UN6W5tj0qrMYV8N9MQMJC',
  NULL,
  'MXF146900091',
  'Hermoso Cariño',
  'Vicente Fernández',
  'hermoso carino',
  'vicente fernandez',
  156866,
  'database/ttml/6UN6W5tj0qrMYV8N9MQMJC.ttml',
  'Bru',
  1,
  'https://i.scdn.co/image/ab67616d0000b2730c517c38161bc892a00e1e15',
  '2026-11-24T02:17:24.046Z'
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
  artwork_url=excluded.artwork_url,
  updated_at=excluded.updated_at;

INSERT INTO songs (id, spotify_id, ytm_id, isrc, title, artist, title_norm, artist_norm, duration_ms, file_path, contributor, is_verified, artwork_url, updated_at)
VALUES (
  'song_0qNMptHdkQuZsWKxZ8rmW2',
  '0qNMptHdkQuZsWKxZ8rmW2',
  NULL,
  'USA2P2519751',
  'Gaadi 150',
  'Vikram Sarkar, THOUGHT',
  'gaadi 150',
  'vikram sarkar thought',
  154666,
  'database/ttml/0qNMptHdkQuZsWKxZ8rmW2.ttml',
  'Bru',
  1,
  'https://i.scdn.co/image/ab67616d0000b27383784ad212cbe0a5c38bcbeb',
  '2026-11-24T02:17:24.172Z'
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
  artwork_url=excluded.artwork_url,
  updated_at=excluded.updated_at;

INSERT INTO songs (id, spotify_id, ytm_id, isrc, title, artist, title_norm, artist_norm, duration_ms, file_path, contributor, is_verified, artwork_url, updated_at)
VALUES (
  'song_6ORXOkZHO36TUYqYxncbUA',
  '6ORXOkZHO36TUYqYxncbUA',
  NULL,
  'QM4TX2615415',
  'Bairi',
  'Virat, Miss Parul, Pradeep Solanki',
  'bairi',
  'virat miss parul pradeep solanki',
  195294,
  'database/ttml/6ORXOkZHO36TUYqYxncbUA.ttml',
  'Bru',
  1,
  'https://i.scdn.co/image/ab67616d0000b27361f01b4fa6f523369d340c75',
  '2026-11-24T02:17:24.334Z'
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
  artwork_url=excluded.artwork_url,
  updated_at=excluded.updated_at;

INSERT INTO songs (id, spotify_id, ytm_id, isrc, title, artist, title_norm, artist_norm, duration_ms, file_path, contributor, is_verified, artwork_url, updated_at)
VALUES (
  'song_7lQ8MOhq6IN2w8EYcFNSUk',
  '7lQ8MOhq6IN2w8EYcFNSUk',
  NULL,
  'USIR10211038',
  'Without Me',
  'Eminem',
  'without me',
  'eminem',
  290320,
  'database/ttml/7lQ8MOhq6IN2w8EYcFNSUk.ttml',
  'Bru',
  1,
  'https://i.scdn.co/image/ab67616d0000b2736ca5c90113b30c3c43ffb8f4',
  '2026-11-24T02:17:24.439Z'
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
  artwork_url=excluded.artwork_url,
  updated_at=excluded.updated_at;

INSERT INTO songs (id, spotify_id, ytm_id, isrc, title, artist, title_norm, artist_norm, duration_ms, file_path, contributor, is_verified, artwork_url, updated_at)
VALUES (
  'song_6icgTkJIKnVzQ48ER6enLA',
  '6icgTkJIKnVzQ48ER6enLA',
  NULL,
  'USA2P2504641',
  'En Privado',
  'Xavi, Manuel Turizo',
  'en privado',
  'xavi manuel turizo',
  199399,
  'database/ttml/6icgTkJIKnVzQ48ER6enLA.ttml',
  'Bru',
  1,
  'https://i.scdn.co/image/ab67616d0000b27336620089429165df2ecfb458',
  '2026-11-24T02:17:24.596Z'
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
  artwork_url=excluded.artwork_url,
  updated_at=excluded.updated_at;
