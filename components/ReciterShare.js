'use client';

const starIcon = (
  <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M10 2L12.2 7.2L18 7.8L13.6 11.6L14.9 17.2L10 14.2L5.1 17.2L6.4 11.6L2 7.8L7.8 7.2L10 2Z" fill="currentColor" />
  </svg>
);

const dotsIcon = (
  <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="10" cy="4" r="1.6" fill="currentColor" />
    <circle cx="10" cy="10" r="1.6" fill="currentColor" />
    <circle cx="10" cy="16" r="1.6" fill="currentColor" />
  </svg>
);

function initials(name) {
  return name.split(' ').filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase();
}

export default function ReciterShare({ reciter }) {
  const appLink = `quranify://reciter/${reciter.id}`;
  const storeLink = 'https://apps.apple.com/app/id6756227351';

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
        <div className="reciter-country">
          <span className="flag">{reciter.flag}</span>
          <span>{reciter.country}</span>
        </div>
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
        {reciter.surahs.map((s, i) => (
          <div className="surah-row" key={s.n}>
            <div className="surah-num">{s.n}</div>
            <div className="surah-info">
              <div className="surah-title">
                <span className="latin">{s.latin}</span>
                <span className="arabic">{s.arabic}</span>
              </div>
              <div className="surah-sub">{s.translation}</div>
            </div>
            <div className={`surah-action${i >= 2 ? ' star' : ''}`}>{i < 2 ? dotsIcon : starIcon}</div>
          </div>
        ))}
      </div>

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
