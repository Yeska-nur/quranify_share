// ---------------------------------------------------------------
// This file is the ONLY place you need to touch to connect real data.
// Right now getReciter() returns mock data. Later, replace the body
// of getReciter() with a fetch() call to your real Quranify API and
// keep the same return shape.
// ---------------------------------------------------------------

const MOCK_RECITERS = {
  '1': {
    id: '1',
    name: 'Mohammed Al-Lohaidan',
    country: 'Saudi Arabia',
    flag: '🇸🇦',
    photo: '',
    surahCount: 114,
    surahs: [
      { n: 1, latin: 'Al-Fatihah', arabic: 'الفاتحة', translation: 'The Opening' },
      { n: 2, latin: 'Al-Baqarah', arabic: 'البقرة', translation: 'The Cow' },
      { n: 3, latin: 'Aal-E-Imran', arabic: 'آل عمران', translation: 'The Family of Imran' },
      { n: 4, latin: 'An-Nisa', arabic: 'النساء', translation: 'The Women' },
      { n: 5, latin: "Al-Ma'idah", arabic: 'المائدة', translation: 'The Table Spread' },
      { n: 6, latin: "Al-An'am", arabic: 'الأنعام', translation: 'The Cattle' },
      { n: 7, latin: "Al-A'raf", arabic: 'الأعراف', translation: 'The Heights' },
    ],
  },
  '2': {
    id: '2',
    name: 'Abu Bakr Al-Shatri',
    country: 'Saudi Arabia',
    flag: '🇸🇦',
    photo: '',
    surahCount: 114,
    surahs: [
      { n: 1, latin: 'Al-Fatihah', arabic: 'الفاتحة', translation: 'The Opening' },
      { n: 2, latin: 'Al-Baqarah', arabic: 'البقرة', translation: 'The Cow' },
      { n: 3, latin: 'Aal-E-Imran', arabic: 'آل عمران', translation: 'The Family of Imran' },
    ],
  },
};

const DEFAULT_RECITER = MOCK_RECITERS['1'];

export async function getReciter(id) {
  // Swap this block for a real fetch, e.g.:
  // const res = await fetch(`https://api.quranify.pro/reciters/${id}`, { next: { revalidate: 3600 } });
  // if (!res.ok) return null;
  // return res.json();

  return MOCK_RECITERS[id] || { ...DEFAULT_RECITER, id };
}
