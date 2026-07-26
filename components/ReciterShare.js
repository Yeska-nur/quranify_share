'use client';

import { useEffect, useRef, useState } from 'react';

const PREVIEW_SECONDS = 45;

const playIcon = (
  <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M6.5 4.8C6.5 4.1 7.3 3.7 7.9 4.1L15.3 9.3C15.8 9.7 15.8 10.4 15.3 10.7L7.9 15.9C7.3 16.3 6.5 15.9 6.5 15.2V4.8Z" fill="currentColor" />
  </svg>
);

const pauseIcon = (
  <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="5.5" y="4.5" width="3" height="11" rx="1" fill="currentColor" />
    <rect x="11.5" y="4.5" width="3" height="11" rx="1" fill="currentColor" />
  </svg>
);

function initials(name) {
  return name.split(' ').filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase();
}

export default function ReciterShare({ reciter }) {
  const audioRef = useRef(null);
  const [playingSurah, setPlayingSurah] = useState(null); // surah number currently playing
  const [progress, setProgress] = useState(0); // 0-1 within the preview window
  const [showPaywall, setShowPaywall] = useState(false);

  const appLink = `quranify://reciter/${reciter.id}`;
  const storeLink = 'https://apps.apple.com/app/id6756227351';

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    function onTimeUpdate() {
      setProgress(Math.min(audio.currentTime / PREVIEW_SECONDS, 1));
      if (audio.currentTime >= PREVIEW_SECONDS) {
        audio.pause();
        audio.currentTime = 0;
        setPlayingSurah(null);
        setProgress(0);
        setShowPaywall(true);
      }
    }
    function onEnded() {
      setPlayingSurah(null);
      setProgress(0);
    }

    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('ended', onEnded);
    return () => {
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('ended', onEnded);
    };
  }, []);

  function toggleSurah(surah) {
    const audio = audioRef.current;
    if (!audio) return;

    if (playingSurah === surah.n) {
      audio.pause();
      setPlayingSurah(null);
      return;
    }

    audio.src = surah.audioUrl;
    audio.currentTime = 0;
    audio.play().catch(() => {});
    setPlayingSurah(surah.n);
    setProgress(0);
  }

  function handleDownloadClick(e) {
    e.preventDefault();
    const fallback = setTimeout(() => {
      window.location.href = storeLink;
    }, 700);
    window.addEventListener('blur', () => clearTimeout(fallback), { once: true });
    window.location.href = appLink;
  }

  return (
    <div className="page">
      <audio ref={audioRef} preload="none" />
      <div className="glow" />

      <div className="brand-badge">
        <svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M8 1L9.7 6.1L15 8L9.7 9.9L8 15L6.3 9.9L1 8L6.3 6.1L8 1Z" fill="#fff" />
        </svg>
        <span>Quranify</span>
      </div>

      <div className="hero">
        <div className="avatar">
          {reciter.photo ? <img src={reciter.photo} alt={reciter.name} /> : initials(reciter.name)}
        </div>
        <div className="reciter-name">{reciter.name}</div>
        {reciter.country && (
          <div className="reciter-country">
            {reciter.flag && <span className="flag">{reciter.flag}</span>}
            <span>{reciter.country}</span>
          </div>
        )}
      </div>

      <div className="stat-row">
        <div className="title">{reciter.surahCount} surahs recorded</div>
        <svg className="cloud" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M5.5 15.5C3.6 15.5 2 13.9 2 12C2 10.3 3.2 8.9 4.8 8.6C5.1 6.5 6.9 5 9 5C10.9 5 12.5 6.2 13.1 7.9C13.4 7.8 13.7 7.8 14 7.8C15.9 7.8 17.5 9.4 17.5 11.3C17.5 13.2 15.9 14.8 14 14.8H5.5Z"
            stroke="rgba(255,255,255,0.9)"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <div className="surah-list">
        {reciter.surahs.map((s) => {
          const isPlaying = playingSurah === s.n;
          const ringDeg = isPlaying ? Math.round(progress * 360) : 0;
          return (
            <div className={`surah-row${isPlaying ? ' is-playing' : ''}`} key={s.n}>
              <div className="surah-num">{s.n}</div>
              <div className="surah-info">
                <div className="surah-title">
                  <span className="latin">{s.latin}</span>
                  <span className="arabic">{s.arabic}</span>
                </div>
                <div className="surah-sub">{s.translation}</div>
              </div>
              <button
                className="play-btn"
                style={{ '--ring': `${ringDeg}deg` }}
                onClick={() => toggleSurah(s)}
                aria-label={isPlaying ? 'Pause preview' : 'Play preview'}
              >
                <span className="play-btn-inner">{isPlaying ? pauseIcon : playIcon}</span>
              </button>
            </div>
          );
        })}
      </div>

      {showPaywall && (
        <div className="paywall" role="dialog" aria-label="Install to continue listening">
          <button className="paywall-close" onClick={() => setShowPaywall(false)} aria-label="Close">
            ×
          </button>
          <div className="paywall-title">That was a 45-second preview</div>
          <div className="paywall-sub">Install Quranify to listen to full surahs, offline</div>
          <a className="cta-button" href={storeLink} onClick={handleDownloadClick}>
            Download Quranify
          </a>
        </div>
      )}

      <div className="cta-wrap">
        <div className="inner">
          <a className="cta-button" href={storeLink} onClick={handleDownloadClick}>
            Download Quranify
          </a>
          <div className="cta-hint">Continue listening in the app</div>
        </div>
      </div>
    </div>
  );
}
