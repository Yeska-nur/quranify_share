import { ImageResponse } from 'next/og';
import { getReciter } from '../../../../lib/reciters';

export const runtime = 'edge';

export async function GET(request, { params }) {
  const reciter = await getReciter(params.id);

  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#000',
          backgroundImage:
            'radial-gradient(circle at 30% 20%, #1c8f6c 0%, transparent 45%), radial-gradient(circle at 70% 70%, #0f5c46 0%, transparent 50%)',
        }}
      >
        <div
          style={{
            width: 160,
            height: 160,
            borderRadius: 9999,
            background: 'linear-gradient(160deg, #2c5b48, #0e2a21)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 56,
            fontWeight: 700,
            color: 'rgba(255,255,255,0.9)',
            marginBottom: 28,
          }}
        >
          {reciter.name.split(' ').slice(0, 2).map((w) => w[0]).join('').toUpperCase()}
        </div>
        <div style={{ fontSize: 48, fontWeight: 700, color: '#fff', marginBottom: 10 }}>
          {reciter.name}
        </div>
        <div style={{ fontSize: 26, color: 'rgba(255,255,255,0.6)' }}>
          {reciter.surahCount} Surahs · Listen on Quranify
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
