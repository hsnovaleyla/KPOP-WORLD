import React, { useEffect, useState } from "react";
import "./SpotifyMusic.css";

const topGroups = [
  { name: "BTS", ig: "@bts.bighitofficial", igUrl: "https://www.instagram.com/bts.bighitofficial/", tt: "@bts_official_bighit", ttUrl: "https://www.tiktok.com/@bts_official_bighit" },
  { name: "BLACKPINK", ig: "@blackpinkofficial", igUrl: "https://www.instagram.com/blackpinkofficial/", tt: "@bp_tiktok", ttUrl: "https://www.tiktok.com/@bp_tiktok" },
  { name: "Stray Kids", ig: "@realstraykids", igUrl: "https://www.instagram.com/realstraykids/", tt: "@jypestraykids", ttUrl: "https://www.tiktok.com/@jypestraykids" },
  { name: "TWICE", ig: "@twicetagram", igUrl: "https://www.instagram.com/twicetagram/", tt: "@twice_tiktok_official", ttUrl: "https://www.tiktok.com/@twice_tiktok_official" },
  { name: "SEVENTEEN", ig: "@saythename_17", igUrl: "https://www.instagram.com/saythename_17/", tt: "@seventeen17_official", ttUrl: "https://www.tiktok.com/@seventeen17_official" },
  { name: "EXO", ig: "@weareone.exo", igUrl: "https://www.instagram.com/weareone.exo/", tt: "@weareone.exo_official", ttUrl: "https://www.tiktok.com/@weareone.exo_official" },
  { name: "NewJeans", ig: "@newjeans_official", igUrl: "https://www.instagram.com/newjeans_official/", tt: "@newjeans_official", ttUrl: "https://www.tiktok.com/@newjeans_official" },
  { name: "ENHYPEN", ig: "@enhypen", igUrl: "https://www.instagram.com/enhypen/", tt: "@enhypen", ttUrl: "https://www.tiktok.com/@enhypen" },
  { name: "TXT", ig: "@txt_bighit", igUrl: "https://www.instagram.com/txt_bighit/", tt: "@txt.bighitent", ttUrl: "https://www.tiktok.com/@txt.bighitent" },
  { name: "aespa", ig: "@aespa_official", igUrl: "https://www.instagram.com/aespa_official/", tt: "@aespa_official", ttUrl: "https://www.tiktok.com/@aespa_official" },
  { name: "Korean Shop Baku", ig: "@koreanshopbaku", igUrl: "https://www.instagram.com/koreanshopbaku/", tt: "@koreanshopbaku", ttUrl: "https://www.tiktok.com/@koreanshopbaku" }
];

const topSpotifySongs = [
  { rank: 1, title: "Dynamite", artist: "BTS", url: "https://open.spotify.com/search/BTS%20Dynamite" },
  { rank: 2, title: "DDU-DU DDU-DU", artist: "BLACKPINK", url: "https://open.spotify.com/search/BLACKPINK%20DDU-DU%20DDU-DU" },
  { rank: 3, title: "Boy With Luv", artist: "BTS feat. Halsey", url: "https://open.spotify.com/search/BTS%20Boy%20With%20Luv" },
  { rank: 4, title: "Kill This Love", artist: "BLACKPINK", url: "https://open.spotify.com/search/BLACKPINK%20Kill%20This%20Love" },
  { rank: 5, title: "God's Menu", artist: "Stray Kids", url: "https://open.spotify.com/search/Stray%20Kids%20Gods%20Menu" },
  { rank: 6, title: "Super Shy", artist: "NewJeans", url: "https://open.spotify.com/search/NewJeans%20Super%20Shy" },
  { rank: 7, title: "Butter", artist: "BTS", url: "https://open.spotify.com/search/BTS%20Butter" },
  { rank: 8, title: "How You Like That", artist: "BLACKPINK", url: "https://open.spotify.com/search/BLACKPINK%20How%20You%20Like%20That" },
  { rank: 9, title: "FANCY", artist: "TWICE", url: "https://open.spotify.com/search/TWICE%20FANCY" },
  { rank: 10, title: "Love Shot", artist: "EXO", url: "https://open.spotify.com/search/EXO%20Love%20Shot" }
];

const youtubeVideos = [
  { title: "BTS — Dynamite", id: "gdZLi9oWNZg" },
  { title: "BLACKPINK — DDU-DU DDU-DU", id: "IHNzOHi8sJs" },
  { title: "PSY — GANGNAM STYLE", id: "9bZkp7q19f0" },
  { title: "BTS — Boy With Luv", id: "XsX3ATc3FbA" },
  { title: "BLACKPINK — Kill This Love", id: "2S24-y0Ij3Y" },
  { title: "Stray Kids — God's Menu", id: "TQTlCHxyuu8" },
  { title: "TWICE — What is Love?", id: "i0p1bmr0EmE" },
  { title: "BTS — Butter", id: "WMweEpGlu_U" },
  { title: "BLACKPINK — How You Like That", id: "ioNng23DkIM" },
  { title: "EXO — Love Shot", id: "pSudEWBAYRE" },
  { title: "SEVENTEEN — Super", id: "-GQg25oP0S4" },
  { title: "NewJeans — Super Shy", id: "ArmDp-zijuc" },
  { title: "aespa — Next Level", id: "4TWR90KJl84" },
  { title: "TWICE — FANCY", id: "kOHB85vDuow" },
  { title: "TXT — 0X1=LOVESONG", id: "d5bbqKYu51w" }
];

const translations = {
  az: {
    line1: "SƏNİN MUSİQİ DÜNYAN",
    line2: "K-POP MUSİQİLƏRİNİ KƏŞF ET",
    searchTitle: "Sevimli qrupunu və ya artistini axtar və Spotify-da dinlə",
    placeholder: "Qrup və ya artist adını yaz...",
    searchBtn: "Spotify-da axtar",
    clearLabel: "Axtarışı təmizlə",
    socialHeading: "K-pop qruplarının rəsmi sosial şəbəkələrindən",
    instagramLabel: "Instagram",
    tiktokLabel: "TikTok",
    listenSpotify: "Spotify-da dinlə",
    topSongsHeading: "K-popun ən məşhur Spotify mahnılarından",
    ytHeading: "K-popun YouTube-da izləyə biləcəyiniz ən gözəl mahnılarından",
    koreanShopBaku: "Korean Shop Baku",
    feat: "ilə"
  },
  en: {
    line1: "YOUR MUSIC WORLD",
    line2: "DISCOVER K-POP MUSIC",
    searchTitle: "Search your favorite group or artist and listen on Spotify",
    placeholder: "Type a group or artist name...",
    searchBtn: "Search on Spotify",
    clearLabel: "Clear search",
    socialHeading: "From official social media of K-pop groups",
    instagramLabel: "Instagram",
    tiktokLabel: "TikTok",
    listenSpotify: "Listen on Spotify",
    topSongsHeading: "From the most popular K-pop Spotify songs",
    ytHeading: "From the best K-pop songs to watch on YouTube",
    koreanShopBaku: "Korean Shop Baku",
    feat: "feat."
  },
  ko: {
    line1: "너만의 음악 세계",
    line2: "K-POP 음악을 만나보세요",
    searchTitle: "좋아하는 그룹이나 아티스트를 검색하고 Spotify에서 들어보세요",
    placeholder: "그룹 또는 아티스트 이름 입력...",
    searchBtn: "Spotify에서 검색",
    clearLabel: "검색어 지우기",
    socialHeading: "K-pop 그룹 공식 SNS 채널",
    instagramLabel: "Instagram",
    tiktokLabel: "TikTok",
    listenSpotify: "Spotify에서 듣기",
    topSongsHeading: "가장 인기 있는 K-pop Spotify 노래",
    ytHeading: "YouTube에서 볼 수 있는 최고의 K-pop 노래",
    koreanShopBaku: "Korean Shop Baku",
    feat: "feat."
  },
  es: {
    line1: "TU MUNDO MUSICAL",
    line2: "DESCUBRE LA MÚSICA K-POP",
    searchTitle: "Busca tu grupo o artista favorito y escúchalo en Spotify",
    placeholder: "Escribe el nombre de un grupo o artista...",
    searchBtn: "Buscar en Spotify",
    clearLabel: "Borrar búsqueda",
    socialHeading: "De las redes sociales oficiales de grupos de K-pop",
    instagramLabel: "Instagram",
    tiktokLabel: "TikTok",
    listenSpotify: "Escuchar en Spotify",
    topSongsHeading: "De las canciones de K-pop más populares en Spotify",
    ytHeading: "De las mejores canciones de K-pop para ver en YouTube",
    koreanShopBaku: "Korean Shop Baku",
    feat: "con"
  },
  ru: {
    line1: "ТВОЙ МУЗЫКАЛЬНЫЙ МИР",
    line2: "ОТКРОЙ ДЛЯ СЕБЯ K-POP МУЗЫКУ",
    searchTitle: "Найди любимую группу или артиста и слушай на Spotify",
    placeholder: "Введите название группы или артиста...",
    searchBtn: "Искать на Spotify",
    clearLabel: "Очистить поиск",
    socialHeading: "Из официальных соцсетей K-pop групп",
    instagramLabel: "Instagram",
    tiktokLabel: "TikTok",
    listenSpotify: "Слушать на Spotify",
    topSongsHeading: "Из самых популярных K-pop песен на Spotify",
    ytHeading: "Из лучших K-pop песен для просмотра на YouTube",
    koreanShopBaku: "Korean Shop Baku",
    feat: "при уч."
  }
};

function normalizeLang(raw) {
  if (!raw || typeof raw !== "string") return null;
  const v = raw.toLowerCase().trim();
  if (translations[v]) return v;
  if (v.startsWith("az")) return "az";
  if (v.startsWith("en")) return "en";
  if (v.startsWith("ko")) return "ko";
  if (v.startsWith("es")) return "es";
  if (v.startsWith("ru")) return "ru";
  return null;
}

function getInitialLang(propLang) {
  const fromProp = normalizeLang(propLang);
  if (fromProp) return fromProp;
  try {
    const saved = normalizeLang(localStorage.getItem("kpop-world-language"));
    if (saved) return saved;
  } catch (_) {}
  return "az";
}

function FlowerSlot({ index }) {
  return (
    <div className={`kp-flower-slot kp-slot-${index}`} aria-hidden="true">
      <svg className="kp-flower-circle-svg" viewBox="0 0 156 156" width="144" height="144">
        <circle
          className="kp-flower-ring-path"
          cx="78"
          cy="78"
          r="68"
          fill="none"
          stroke="#581c87"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>
      <svg className="kp-flower-petals-svg" viewBox="0 0 140 140" width="126" height="126">
        <g transform="translate(70, 70)">
          <ellipse cx="0" cy="-36" rx="18" ry="28" fill="#581c87" transform="rotate(0)" />
          <ellipse cx="0" cy="-36" rx="18" ry="28" fill="#4c1d95" transform="rotate(72)" />
          <ellipse cx="0" cy="-36" rx="18" ry="28" fill="#581c87" transform="rotate(144)" />
          <ellipse cx="0" cy="-36" rx="18" ry="28" fill="#4c1d95" transform="rotate(216)" />
          <ellipse cx="0" cy="-36" rx="18" ry="28" fill="#581c87" transform="rotate(288)" />
          <circle cx="0" cy="0" r="14" fill="#f3e8ff" stroke="#3b0764" strokeWidth="3" />
        </g>
      </svg>
    </div>
  );
}

function ChevronArrow({ isOpen }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{
        transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
        transition: "transform 0.25s ease"
      }}
    >
      <polyline points="18 15 12 9 6 15" />
    </svg>
  );
}

export default function SpotifyMusic({ language }) {
  const [lang, setLang] = useState(() => getInitialLang(language));
  const [groupQuery, setGroupQuery] = useState("");
  const [igOpen, setIgOpen] = useState(false);
  const [ttOpen, setTtOpen] = useState(false);
  const [songsOpen, setSongsOpen] = useState(false);

  useEffect(() => {
    const mapped = normalizeLang(language);
    if (mapped) {
      setLang(mapped);
    }
  }, [language]);

  useEffect(() => {
    const onCustomLang = (e) => {
      const mapped = normalizeLang(e?.detail);
      if (mapped) {
        setLang(mapped);
      }
    };

    const onStorage = (e) => {
      if (!e.key || e.key === "kpop-world-language") {
        try {
          const mapped = normalizeLang(localStorage.getItem("kpop-world-language"));
          if (mapped) setLang(mapped);
        } catch (_) {}
      }
    };

    window.addEventListener("kpop-language-change", onCustomLang);
    window.addEventListener("storage", onStorage);

    return () => {
      window.removeEventListener("kpop-language-change", onCustomLang);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const t = translations[lang] || translations.az;

  const formatGroupName = (name) =>
    name === "Korean Shop Baku" ? t.koreanShopBaku : name;

  const formatArtistName = (artist) =>
    artist.replace("feat.", t.feat);

  const handleSpotifySearch = (e) => {
    e.preventDefault();
    const q = groupQuery.trim() || "K-pop";
    window.open(`https://open.spotify.com/search/${encodeURIComponent(q)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="kp-music-wrapper">
      <header className="kp-hero-header">
        <div className="kp-side-column kp-side-left">
          <FlowerSlot index={1} />
          <FlowerSlot index={2} />
          <FlowerSlot index={3} />
        </div>

        <div className="kp-hero-center-stack">
          <div className="kp-hero-texts">
            <p className="kp-hero-line1">{t.line1}</p>
            <h1 className="kp-hero-line2">{t.line2}</h1>
          </div>

          <section className="kp-center-search-section">
            <h2 className="kp-center-search-title">{t.searchTitle}</h2>
            <form className="kp-search-form" onSubmit={handleSpotifySearch}>
              <div className="kp-input-wrapper">
                <input
                  type="text"
                  className="kp-purple-input"
                  value={groupQuery}
                  onChange={(e) => setGroupQuery(e.target.value)}
                  placeholder={t.placeholder}
                />
                {groupQuery.length > 0 && (
                  <button
                    type="button"
                    className="kp-clear-x-btn"
                    onClick={() => setGroupQuery("")}
                    title={t.clearLabel}
                    aria-label={t.clearLabel}
                  >
                    ×
                  </button>
                )}
              </div>
              <button type="submit" className="kp-purple-btn">
                <span className="kp-underlined-white">{t.searchBtn}</span>
              </button>
            </form>
          </section>
        </div>

        <div className="kp-side-column kp-side-right">
          <FlowerSlot index={1} />
          <FlowerSlot index={2} />
          <FlowerSlot index={3} />
        </div>
      </header>

      <section className="kp-purple-box kp-social-section">
        <h2 className="kp-section-heading">{t.socialHeading}</h2>

        <div className="kp-social-columns">
          <div className="kp-social-block">
            <div className="kp-platform-header-row">
              <h3 className="kp-platform-title">
                <span className="kp-platform-icon" aria-hidden="true">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                </span>
                <span>{t.instagramLabel}</span>
              </h3>
              <button
                type="button"
                className={`kp-arrow-toggle ${igOpen ? "is-open" : ""}`}
                onClick={() => setIgOpen((prev) => !prev)}
                aria-expanded={igOpen}
                aria-label={t.instagramLabel}
              >
                <ChevronArrow isOpen={igOpen} />
              </button>
            </div>

            {igOpen && (
              <div className="kp-social-list">
                {topGroups.map((g, idx) => (
                  <div key={`ig-${g.name}`} className="kp-social-row">
                    <span className="kp-group-label">{idx + 1}. {formatGroupName(g.name)}</span>
                    <a href={g.igUrl} target="_blank" rel="noopener noreferrer" className="kp-handle-badge">
                      <span className="kp-underlined-white">{g.ig}</span>
                    </a>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="kp-social-block">
            <div className="kp-platform-header-row">
              <h3 className="kp-platform-title">
                <span className="kp-platform-icon" aria-hidden="true">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                  </svg>
                </span>
                <span>{t.tiktokLabel}</span>
              </h3>
              <button
                type="button"
                className={`kp-arrow-toggle ${ttOpen ? "is-open" : ""}`}
                onClick={() => setTtOpen((prev) => !prev)}
                aria-expanded={ttOpen}
                aria-label={t.tiktokLabel}
              >
                <ChevronArrow isOpen={ttOpen} />
              </button>
            </div>

            {ttOpen && (
              <div className="kp-social-list">
                {topGroups.map((g, idx) => (
                  <div key={`tt-${g.name}`} className="kp-social-row">
                    <span className="kp-group-label">{idx + 1}. {formatGroupName(g.name)}</span>
                    <a href={g.ttUrl} target="_blank" rel="noopener noreferrer" className="kp-handle-badge">
                      <span className="kp-underlined-white">{g.tt}</span>
                    </a>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="kp-purple-box kp-top-songs-section">
        <div className="kp-songs-header-row">
          <h2 className="kp-section-heading kp-songs-heading-inline">{t.topSongsHeading}</h2>
          <button
            type="button"
            className={`kp-arrow-toggle ${songsOpen ? "is-open" : ""}`}
            onClick={() => setSongsOpen((prev) => !prev)}
            aria-expanded={songsOpen}
            aria-label={t.topSongsHeading}
          >
            <ChevronArrow isOpen={songsOpen} />
          </button>
        </div>

        {songsOpen && (
          <div className="kp-songs-grid">
            {topSpotifySongs.map((song) => (
              <div key={song.rank} className="kp-song-card">
                <div className="kp-song-info">
                  <span className="kp-song-rank">{song.rank}.</span>
                  <div>
                    <div className="kp-song-title">{song.title}</div>
                    <div className="kp-song-artist">{formatArtistName(song.artist)}</div>
                  </div>
                </div>
                <a href={song.url} target="_blank" rel="noopener noreferrer" className="kp-song-spotify-btn">
                  <span className="kp-underlined-white">{t.listenSpotify}</span>
                </a>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="kp-purple-box kp-youtube-section">
        <h2 className="kp-section-heading">{t.ytHeading}</h2>
        <div className="kp-youtube-grid">
          {youtubeVideos.map((vid, idx) => (
            <div key={vid.id} className="kp-video-card">
              <div className="kp-video-frame-wrap">
                <iframe
                  src={`https://www.youtube.com/embed/${vid.id}`}
                  title={`${idx + 1}. ${vid.title}`}
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <div className="kp-video-caption">{idx + 1}. {vid.title}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
