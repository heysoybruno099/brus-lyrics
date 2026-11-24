import * as fs from 'node:fs';
import * as path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  formatTimestampTTML,
  normalizeString,
  parseTimestampTTML,
  type CatalogEntry,
  type CatalogFile,
} from '@brus-lyrics/shared-types';
import { jsonToTTML } from '../packages/ttml-engine/src/json-parser.js';
import { validateTTML } from '../packages/ttml-engine/src/validator.js';
import { syncEmbeddedLyricsMap } from './ingest-inbox.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const sourceFolder = 'C:\\Users\\Bruno PC\\Downloads\\bru lyrics #3';
const ttmlDir = path.join(rootDir, 'database', 'ttml');
const catalogPath = path.join(rootDir, 'database', 'catalog.json');
const sqlOutputPath = path.join(rootDir, 'database', 'migrations', 'batch_3_inserts.sql');
const spotifyServicePath = path.join(rootDir, 'packages', 'sync-studio', 'src', 'lib', 'spotify-service.ts');

const TTML_TRACK_MAP: Record<string, { spotifyId: string; title: string; artist: string }> = {
  'Calle 13 - Japon.ttml': {
    spotifyId: '0aVQuMXhuSBbdychCqu4LS',
    title: 'Japon',
    artist: 'Calle 13',
  },
  'Dixson Waz - Toco Toco To.ttml': {
    spotifyId: '2od5sSNb5SsiYvlfsdx3UK',
    title: 'Toco Toco To',
    artist: 'Dixson Waz',
  },
  'Eddy Herrera - Tu Eres Ajena.ttml': {
    spotifyId: '1jD48pmiHMSVHHPzKLi4P3',
    title: 'Tu Eres Ajena',
    artist: 'Eddy Herrera',
  },
  'Oro Solido - Abusadora.ttml': {
    spotifyId: '0Pr05tDGNCf4f8Fe8ubSJ4',
    title: 'Abusadora',
    artist: 'Oro Solido',
  },
  'Vikram Sarkar - Gaadi 150.ttml': {
    spotifyId: '0qNMptHdkQuZsWKxZ8rmW2',
    title: 'Gaadi 150',
    artist: 'Vikram Sarkar, THOUGHT',
  },
  'Virat - Bairi.ttml': {
    spotifyId: '6ORXOkZHO36TUYqYxncbUA',
    title: 'Bairi',
    artist: 'Virat, Miss Parul, Pradeep Solanki',
  },
  'Without Me - Eminem.ttml': {
    spotifyId: '7lQ8MOhq6IN2w8EYcFNSUk',
    title: 'Without Me',
    artist: 'Eminem',
  },
};

function normChar(c: string): string {
  return c.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

/**
 * Sequential syllable alignment: marks IsPartOfWord=true on syllables that form parts of words
 */
function markSyllablesPartOfWord(syllables: any[], refText?: string): any[] {
  if (!syllables || syllables.length === 0) return [];
  const result = syllables.map((s) => ({ ...s, IsPartOfWord: false }));
  if (!refText || !refText.trim() || syllables.length === 1) return result;

  const rawText = refText.trim();
  const normRaw = rawText.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  let textPos = 0;

  for (let i = 0; i < result.length - 1; i++) {
    const curSyl = result[i].Text || result[i].text || '';
    const nextSyl = result[i + 1].Text || result[i + 1].text || '';

    const curClean = curSyl.replace(/[^a-zA-Z0-9áéíóúñüÁÉÍÓÚÑÜ]/g, '');
    const nextClean = nextSyl.replace(/[^a-zA-Z0-9áéíóúñüÁÉÍÓÚÑÜ]/g, '');

    if (!curClean || !nextClean) continue;

    const normCur = normChar(curClean);
    const normNext = normChar(nextClean);

    let matchIdx = -1;
    for (let p = textPos; p <= normRaw.length - normCur.length; p++) {
      if (normRaw.substring(p, p + normCur.length) === normCur) {
        matchIdx = p;
        break;
      }
    }

    if (matchIdx !== -1) {
      const curEndInText = matchIdx + normCur.length;
      const remainder = normRaw.substring(curEndInText);

      // Check if remainder immediately starts with nextClean (no whitespace between)
      if (remainder.startsWith(normNext) || remainder.startsWith('-' + normNext)) {
        result[i].IsPartOfWord = true;
      } else {
        const matchNext = remainder.search(new RegExp('^' + normNext));
        if (matchNext === 0) {
          result[i].IsPartOfWord = true;
        }
      }
      textPos = curEndInText;
    }
  }

  return result;
}

/**
 * Fix JSON payload by joining syllables that belong to the same word
 */
function fixJsonSyllables(jsonObj: any): any {
  const clone = JSON.parse(JSON.stringify(jsonObj));
  const draftLines = clone.draft?.lines || clone.draft?.Lines || [];
  const content = clone.lyrics?.Content || clone.Content || [];

  for (let i = 0; i < content.length; i++) {
    const cItem = content[i];
    const dItem = draftLines[i];
    const refText = dItem?.text || dItem?.Text || '';

    if (cItem?.Lead?.Syllables && Array.isArray(cItem.Lead.Syllables)) {
      cItem.Lead.Syllables = markSyllablesPartOfWord(cItem.Lead.Syllables, refText);
    }

    if (cItem?.Background && Array.isArray(cItem.Background)) {
      for (const bg of cItem.Background) {
        if (bg.Syllables && Array.isArray(bg.Syllables)) {
          bg.Syllables = markSyllablesPartOfWord(bg.Syllables, bg.text || refText);
        }
      }
    }
  }

  return clone;
}

/**
 * Cleans TTML subtext parentheses: removes outer ( and ) from text inside spans in <body>
 */
function cleanTtmlSubtextParens(ttmlXml: string): string {
  return ttmlXml.replace(/<body\b([\s\S]*?)<\/body>/i, (match, bodyInner) => {
    const cleanedBody = bodyInner.replace(/>([^<]+)</g, (_m, textContent) => {
      const cleaned = textContent.replace(/\(/g, '').replace(/\)/g, '');
      return `>${cleaned}<`;
    });
    return `<body${cleanedBody}</body>`;
  });
}

function normalizeTtmlXml(xml: string, spotifyId: string): string {
  let res = cleanTtmlSubtextParens(xml);

  // 1. Ensure <tt> has xmlns="http://www.w3.org/ns/ttml"
  if (!res.includes('xmlns="http://www.w3.org/ns/ttml"') && !res.includes("xmlns='http://www.w3.org/ns/ttml'")) {
    res = res.replace(/<tt\b([^>]*)>/i, '<tt xmlns="http://www.w3.org/ns/ttml"$1>');
  }
  // 2. Ensure xmlns:ttm exists
  if (!res.includes('xmlns:ttm=')) {
    res = res.replace(/<tt\b([^>]*)>/i, '<tt xmlns:ttm="http://www.w3.org/ns/ttml#metadata"$1>');
  }
  // 3. Ensure xmlns:itunes exists
  if (!res.includes('xmlns:itunes=')) {
    res = res.replace(/<tt\b([^>]*)>/i, '<tt xmlns:itunes="http://music.apple.com/lyric-ttml-extensions"$1>');
  }
  // 4. Ensure <metadata> has <itunes:spotifyId>
  if (!res.includes('<itunes:spotifyId>') && !res.includes('<spotifyId>')) {
    res = res.replace(/<metadata>/i, `<metadata>\n      <itunes:spotifyId>${spotifyId}</itunes:spotifyId>`);
  }
  // 5. Ensure <itunes:contributor>
  if (!res.includes('<itunes:contributor>')) {
    res = res.replace(/<\/metadata>/i, `      <itunes:contributor>Bru</itunes:contributor>\n    </metadata>`);
  }
  // 6. Fix any span or p with inverted timestamps (where end <= begin)
  res = res.replace(/\bbegin=["']([^"']+)["']\s+end=["']([^"']+)["']/gi, (match, bStr, eStr) => {
    const bMs = parseTimestampTTML(bStr);
    const eMs = parseTimestampTTML(eStr);
    if (eMs <= bMs) {
      const fixedEnd = formatTimestampTTML(bMs + 350);
      return `begin="${bStr}" end="${fixedEnd}"`;
    }
    return match;
  });
  res = res.replace(/\bend=["']([^"']+)["']\s+begin=["']([^"']+)["']/gi, (match, eStr, bStr) => {
    const bMs = parseTimestampTTML(bStr);
    const eMs = parseTimestampTTML(eStr);
    if (eMs <= bMs) {
      const fixedEnd = formatTimestampTTML(bMs + 350);
      return `begin="${bStr}" end="${fixedEnd}"`;
    }
    return `begin="${bStr}" end="${eStr}"`;
  });

  return res;
}

async function getSpotifyToken(): Promise<string> {
  const clientId = 'ec99db82c31b4c78bafa0c79438e7818';
  const clientSecret = '1be1e798442e4f5f94c361f0454e03dc';
  const creds = Buffer.from(`${clientId}:${clientSecret}`).toString('base64');
  const res = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: {
      Authorization: `Basic ${creds}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: 'grant_type=client_credentials',
  });
  const data = (await res.json()) as any;
  return data.access_token;
}

async function fetchSpotifyTrack(token: string, trackId: string): Promise<any> {
  try {
    const res = await fetch(`https://api.spotify.com/v1/tracks/${trackId}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

function escapeSql(str: string): string {
  return str.replace(/'/g, "''");
}

async function main() {
  console.log('[Batch 3 Ingest] Starting ingestion for Batch 3...');
  const token = await getSpotifyToken();

  if (!fs.existsSync(ttmlDir)) {
    fs.mkdirSync(ttmlDir, { recursive: true });
  }

  // Load existing catalog.json
  let catalogData: CatalogFile = {
    version: 1,
    updated_at: new Date().toISOString(),
    songs: [],
  };

  if (fs.existsSync(catalogPath)) {
    try {
      const raw = JSON.parse(fs.readFileSync(catalogPath, 'utf-8'));
      if (Array.isArray(raw)) {
        catalogData.songs = raw;
      } else if (raw && Array.isArray(raw.songs)) {
        catalogData = raw;
      }
    } catch (err) {
      console.warn('[Batch 3 Ingest] Failed to parse existing catalog.json', err);
    }
  }

  const allSourceFiles = fs.readdirSync(sourceFolder);
  console.log(`[Batch 3 Ingest] Found ${allSourceFiles.length} files in ${sourceFolder}`);

  const generatedSql: string[] = [];
  const featuredTracksToAdd: any[] = [];
  const artworkMapEntries: [string, string][] = [];

  let successCount = 0;

  for (const fileName of allSourceFiles) {
    const sourceFilePath = path.join(sourceFolder, fileName);
    const ext = path.extname(fileName).toLowerCase();

    let spotifyId = '';
    let fallbackTitle = '';
    let fallbackArtist = '';

    if (ext === '.ttml') {
      const mapping = TTML_TRACK_MAP[fileName];
      if (!mapping) {
        console.error(`[Batch 3 Ingest] Unknown TTML file mapping: ${fileName}`);
        continue;
      }
      spotifyId = mapping.spotifyId;
      fallbackTitle = mapping.title;
      fallbackArtist = mapping.artist;
    } else if (ext === '.json') {
      const rawJson = JSON.parse(fs.readFileSync(sourceFilePath, 'utf-8'));
      spotifyId = rawJson.trackId || (rawJson.trackUri ? rawJson.trackUri.replace(/^spotify:track:/i, '') : '');
      fallbackTitle = rawJson.title || fileName.replace(/\.json$/i, '');
      fallbackArtist = rawJson.artist || 'Unknown Artist';
    } else {
      console.warn(`[Batch 3 Ingest] Skipping unsupported file extension: ${fileName}`);
      continue;
    }

    if (!spotifyId) {
      console.error(`[Batch 3 Ingest] Could not resolve Spotify ID for ${fileName}`);
      continue;
    }

    // Fetch canonical metadata & artwork from Spotify
    const spTrack = await fetchSpotifyTrack(token, spotifyId);
    const title = spTrack?.name || fallbackTitle;
    const artist = spTrack?.artists?.map((a: any) => a.name).join(', ') || fallbackArtist;
    const album = spTrack?.album?.name || '';
    const durationMs = spTrack?.duration_ms || 0;
    const isrc = spTrack?.external_ids?.isrc || null;
    const artworkUrl = spTrack?.album?.images?.[0]?.url || 'https://i.scdn.co/image/ab67616d0000b273b06cf595709fa22a46c3b6ce';

    let finalTtml = '';

    if (ext === '.ttml') {
      const rawContent = fs.readFileSync(sourceFilePath, 'utf-8');
      finalTtml = normalizeTtmlXml(rawContent, spotifyId);
    } else if (ext === '.json') {
      const rawJson = JSON.parse(fs.readFileSync(sourceFilePath, 'utf-8'));
      const fixedJson = fixJsonSyllables(rawJson);
      finalTtml = jsonToTTML(fixedJson, {
        spotifyId,
        contributor: 'Bru',
      });
      // Also clean any subtext parens from generated TTML
      finalTtml = cleanTtmlSubtextParens(finalTtml);
    }

    // Validate the resulting TTML XML
    const validation = validateTTML(finalTtml);
    if (!validation.valid) {
      console.error(`[Batch 3 Ingest] Validation failed for ${fileName}: ${validation.error}`);
      continue;
    }

    // Write TTML file to database/ttml/<spotifyId>.ttml
    const targetTtmlPath = path.join(ttmlDir, `${spotifyId}.ttml`);
    fs.writeFileSync(targetTtmlPath, finalTtml, 'utf-8');

    // Add or update catalog.json entry
    const songId = `song_${spotifyId}`;
    const relativeFilePath = `database/ttml/${spotifyId}.ttml`;
    const nowIso = new Date().toISOString();

    const existingIndex = catalogData.songs.findIndex(
      (s) => s.id === songId || s.spotify_id === spotifyId
    );

    const catalogEntry: CatalogEntry = {
      id: songId,
      title,
      artist,
      duration_ms: durationMs,
      file_path: relativeFilePath,
      created_at: existingIndex >= 0 ? catalogData.songs[existingIndex]!.created_at : nowIso,
      updated_at: nowIso,
      is_verified: 1,
      contributor: 'Bru',
      spotify_id: spotifyId,
      youtube_id: null,
      isrc: isrc || null,
      album: album || undefined,
      artwork_url: artworkUrl,
    };

    if (existingIndex >= 0) {
      catalogData.songs[existingIndex] = catalogEntry;
    } else {
      catalogData.songs.push(catalogEntry);
    }

    // Prepare SQL Insert statement
    const titleNorm = normalizeString(title);
    const artistNorm = normalizeString(artist);
    const sql = `INSERT INTO songs (id, spotify_id, ytm_id, isrc, title, artist, title_norm, artist_norm, duration_ms, file_path, contributor, is_verified, artwork_url, updated_at)
VALUES (
  '${escapeSql(songId)}',
  '${escapeSql(spotifyId)}',
  NULL,
  ${isrc ? `'${escapeSql(isrc)}'` : 'NULL'},
  '${escapeSql(title)}',
  '${escapeSql(artist)}',
  '${escapeSql(titleNorm)}',
  '${escapeSql(artistNorm)}',
  ${durationMs},
  '${escapeSql(relativeFilePath)}',
  'Bru',
  1,
  '${escapeSql(artworkUrl)}',
  '${nowIso}'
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
  updated_at=excluded.updated_at;`;

    generatedSql.push(sql);

    // Prepare featured track and artwork map entries
    featuredTracksToAdd.push({
      id: `spotify_${spotifyId}`,
      spotifyId,
      ytmId: null,
      title,
      artist,
      album,
      artworkUrl,
      durationMs,
      source: 'verified',
      isSyllableSynced: true,
      contributor: 'Bru',
    });

    artworkMapEntries.push([spotifyId, artworkUrl]);
    successCount++;
    console.log(`[Batch 3 Ingest] [${successCount}/${allSourceFiles.length}] Processed "${title}" (${spotifyId})`);
  }

  // Save updated catalog.json
  catalogData.updated_at = new Date().toISOString();
  fs.writeFileSync(catalogPath, JSON.stringify(catalogData, null, 2) + '\n', 'utf-8');
  console.log(`[Batch 3 Ingest] catalog.json updated with ${catalogData.songs.length} total entries.`);

  // Write SQL statements
  const sqlContent = generatedSql.join('\n\n') + '\n';
  fs.writeFileSync(sqlOutputPath, sqlContent, 'utf-8');
  console.log(`[Batch 3 Ingest] SQL statements written to: ${sqlOutputPath}`);

  // Sync embedded-lyrics.ts
  syncEmbeddedLyricsMap(rootDir, ttmlDir);

  // Update spotify-service.ts
  if (fs.existsSync(spotifyServicePath)) {
    let serviceCode = fs.readFileSync(spotifyServicePath, 'utf-8');

    for (const track of featuredTracksToAdd) {
      if (!serviceCode.includes(`spotifyId: '${track.spotifyId}'`)) {
        const trackCode = `  {
    id: '${track.id}',
    spotifyId: '${track.spotifyId}',
    ytmId: null,
    title: ${JSON.stringify(track.title)},
    artist: ${JSON.stringify(track.artist)},
    album: ${JSON.stringify(track.album)},
    artworkUrl: '${track.artworkUrl}',
    durationMs: ${track.durationMs},
    source: 'verified',
    isSyllableSynced: true,
    contributor: 'Bru',
  },`;
        serviceCode = serviceCode.replace(
          /export const VERIFIED_FEATURED_TRACKS: UnifiedSongItem\[\] = \[/,
          `export const VERIFIED_FEATURED_TRACKS: UnifiedSongItem[] = [\n${trackCode}`
        );
      }
    }

    for (const [sId, artUrl] of artworkMapEntries) {
      if (!serviceCode.includes(`'${sId}':`)) {
        serviceCode = serviceCode.replace(
          /const SPOTIFY_ARTWORK_MAP: Record<string, string> = {/,
          `const SPOTIFY_ARTWORK_MAP: Record<string, string> = {\n  '${sId}': '${artUrl}',`
        );
      }
    }

    fs.writeFileSync(spotifyServicePath, serviceCode, 'utf-8');
    console.log('[Batch 3 Ingest] Updated VERIFIED_FEATURED_TRACKS and SPOTIFY_ARTWORK_MAP in spotify-service.ts');
  }

  console.log(`[Batch 3 Ingest] Done! Ingested ${successCount} batch 3 songs successfully.`);
}

main().catch((err) => {
  console.error('[Batch 3 Ingest] Error:', err);
  process.exit(1);
});
