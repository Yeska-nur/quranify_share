import { getReciter } from '../../../lib/reciters';
import ReciterShare from '../../../components/ReciterShare';

// This runs on the SERVER, before any JS executes in the browser.
// Telegram/WhatsApp/iMessage bots read exactly what this function returns —
// they never run your React code, so this has to be server-side.
export async function generateMetadata({ params }) {
  const reciter = await getReciter(params.id);
  const title = `${reciter.name} — Quranify`;
  const description = `${reciter.name} · ${reciter.surahCount} Surahs · Listen on Quranify`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: [`/api/og/${reciter.id}`],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`/api/og/${reciter.id}`],
    },
  };
}

export default async function ReciterPage({ params }) {
  const reciter = await getReciter(params.id);
  return <ReciterShare reciter={reciter} />;
}
