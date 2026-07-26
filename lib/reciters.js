import reciterAudio from './data/reciter-audio.json';
import surahMeta from './data/surahs.json';

// ---------------------------------------------------------------
// This file is the ONLY place you need to touch to connect more data.
//
// reciter-audio.json  — real export from the app's DB: { reciter_id: { name, surahs: { surah_id: url } } }
// surahs.json         — static list of all 114 surahs (name/arabic/translation), doesn't depend on reciter
//
// Still missing per reciter: country, flag, photo. Fill those in
// RECITER_EXTRAS below as you get them — everything else already works.
// ---------------------------------------------------------------

const RECITER_EXTRAS = {
  // '1005': { country: 'Uzbekistan', flag: '🇺🇿', photo: 'https://...' },
};

function buildReciter(id) {
  const entry = reciterAudio[id];
  if (!entry) return null;

  const extras = RECITER_EXTRAS[id] || {};
  const surahs = surahMeta
    .filter((s) => entry.surahs[String(s.n)])
    .map((s) => ({ ...s, audioUrl: entry.surahs[String(s.n)] }));

  return {
    id,
    name: entry.name,
    country: extras.country || '',
    flag: extras.flag || '',
    photo: extras.photo || '',
    surahCount: surahs.length,
    surahs,
  };
}

const FALLBACK_ID = Object.keys(reciterAudio)[0];

export async function getReciter(id) {
  // Swap this block for a real fetch to your API once you'd rather not
  // ship the whole dataset in the bundle, e.g.:
  // const res = await fetch(`https://api.quranify.pro/reciters/${id}`, { next: { revalidate: 3600 } });
  // if (!res.ok) return null;
  // return res.json();

  return buildReciter(id) || buildReciter(FALLBACK_ID);
}
