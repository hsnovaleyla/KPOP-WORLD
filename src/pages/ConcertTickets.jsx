
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './ConcertTickets.css'

const translations = {
  az: {
    back: 'Geri',
    eyebrow: 'KPOP WORLD • CANLI TƏDBİRLƏR',
    title: 'Konsert biletləri',
    subtitle: 'Sevimli K-pop artistlərin. Onların canlı səhnələri. Növbəti unudulmaz təcrübən.',
    motivationTitle: 'Növbəti K-pop konsertin unudulmaz olsun!',
    motivationText: 'Sevimli artistlərini canlı səhnədə izləmək xəyalını gerçəkləşdir. Konsert elanlarını və biletləri araşdır, musiqinin sehrini canlı yaşa!',
    searchTitle: 'Sevimli artistini tap',
    searchDescription: 'İstənilən K-pop qrupu və ya solo artisti axtararaq konsert biletlərini kəşf et.',
    placeholder: 'BTS, BLACKPINK, Stray Kids və ya başqa artist...',
    error: 'Zəhmət olmasa, K-pop qrupu və ya artistin adını daxil et.',
    searchButton: 'Rəsmi biletləri axtar →',
    footer: '♡ KPOP WORLD — Musiqini hiss et. Anı yaşa.',
    footerSmall: 'Bilet axtarışı və satınalma xarici bilet platformasında həyata keçirilir.'
  },
  en: {
    back: 'Back',
    eyebrow: 'KPOP WORLD • LIVE EVENTS',
    title: 'Concert Tickets',
    subtitle: 'Your favourite K-pop artists. Their live stages. Your next unforgettable experience.',
    motivationTitle: 'Your Next K-pop Concert Could Be Unforgettable!',
    motivationText: 'Make your dream of seeing your favourite artists live come true. Explore concert announcements and tickets, and get ready to experience the magic of music!',
    searchTitle: 'Find Your Favourite Artist',
    searchDescription: 'Search for any K-pop group or solo artist and explore their concert tickets.',
    placeholder: 'Enter BTS, BLACKPINK, Stray Kids or any artist...',
    error: 'Please enter a K-pop group or artist name.',
    searchButton: 'Search Official Tickets →',
    footer: '♡ KPOP WORLD — Feel the Music. Live the Moment.',
    footerSmall: 'Ticket searches and purchases are handled by the external ticketing website.'
  },
  ru: {
    back: 'Назад',
    eyebrow: 'KPOP WORLD • КОНЦЕРТЫ',
    title: 'Билеты на концерты',
    subtitle: 'Твои любимые K-pop артисты, их живые выступления и незабываемые впечатления.',
    motivationTitle: 'Пусть следующий K-pop концерт станет незабываемым!',
    motivationText: 'Осуществи мечту увидеть любимых артистов на сцене. Узнавай о концертах и билетах и приготовься почувствовать магию музыки!',
    searchTitle: 'Найди своего любимого артиста',
    searchDescription: 'Ищи любую K-pop группу или сольного исполнителя и узнавай о билетах на концерты.',
    placeholder: 'Введи BTS, BLACKPINK, Stray Kids или имя артиста...',
    error: 'Пожалуйста, введи название K-pop группы или имя артиста.',
    searchButton: 'Найти официальные билеты →',
    footer: '♡ KPOP WORLD — Почувствуй музыку. Живи моментом.',
    footerSmall: 'Поиск и покупка билетов осуществляются на внешнем сайте.'
  },
  es: {
    back: 'Volver',
    eyebrow: 'KPOP WORLD • EVENTOS EN VIVO',
    title: 'Entradas para conciertos',
    subtitle: 'Tus artistas favoritos de K-pop, sus escenarios y tu próxima experiencia inolvidable.',
    motivationTitle: '¡Tu próximo concierto de K-pop puede ser inolvidable!',
    motivationText: 'Haz realidad tu sueño de ver a tus artistas favoritos en directo. Descubre anuncios de conciertos y entradas, ¡y prepárate para vivir la magia de la música!',
    searchTitle: 'Encuentra a tu artista favorito',
    searchDescription: 'Busca cualquier grupo de K-pop o artista solista y descubre sus entradas para conciertos.',
    placeholder: 'Escribe BTS, BLACKPINK, Stray Kids o cualquier artista...',
    error: 'Por favor, introduce el nombre de un grupo o artista de K-pop.',
    searchButton: 'Buscar entradas oficiales →',
    footer: '♡ KPOP WORLD — Siente la música. Vive el momento.',
    footerSmall: 'La búsqueda y compra de entradas se realizan en una página web externa.'
  },
  ko: {
    back: '뒤로',
    eyebrow: 'KPOP WORLD • 라이브 이벤트',
    title: '콘서트 티켓',
    subtitle: '좋아하는 K-pop 아티스트와 라이브 무대, 잊지 못할 다음 경험을 만나보세요.',
    motivationTitle: '다음 K-pop 콘서트를 잊지 못할 추억으로 만들어 보세요!',
    motivationText: '좋아하는 아티스트를 직접 만나는 꿈을 이루어 보세요. 콘서트 소식과 티켓을 확인하고 음악의 특별한 순간을 경험해 보세요!',
    searchTitle: '좋아하는 아티스트 찾기',
    searchDescription: '원하는 K-pop 그룹이나 솔로 아티스트를 검색하고 콘서트 티켓을 확인하세요.',
    placeholder: 'BTS, BLACKPINK, Stray Kids 또는 아티스트 이름 입력...',
    error: 'K-pop 그룹 또는 아티스트 이름을 입력해 주세요.',
    searchButton: '공식 티켓 검색 →',
    footer: '♡ KPOP WORLD — 음악을 느끼고 순간을 즐기세요.',
    footerSmall: '티켓 검색 및 구매는 외부 티켓 웹사이트에서 진행됩니다.'
  }
}

const ConcertTickets = () => {
  const navigate = useNavigate()
  const [artist, setArtist] = useState('')
  const [error, setError] = useState('')

  const [language, setLanguage] = useState(() => {
    const savedLanguage =
      localStorage.getItem('kpop-world-language') || 'en'

    return translations[savedLanguage] ? savedLanguage : 'en'
  })

  const t = translations[language] || translations.en

  useEffect(() => {
    function updateLanguage() {
      const savedLanguage =
        localStorage.getItem('kpop-world-language') || 'en'

      setLanguage(
        translations[savedLanguage] ? savedLanguage : 'en'
      )
    }

    window.addEventListener('languageChanged', updateLanguage)
    window.addEventListener('storage', updateLanguage)

    return () => {
      window.removeEventListener('languageChanged', updateLanguage)
      window.removeEventListener('storage', updateLanguage)
    }
  }, [])

  const searchOfficialTickets = () => {
    const artistName = artist.trim()

    if (!artistName) {
      setError(t.error)
      return
    }

    const ticketUrl = `https://www.ticketmaster.com/search?q=${encodeURIComponent(artistName)}`

    window.open(ticketUrl, '_blank', 'noopener,noreferrer')
    setError('')
  }

  return (
    <main className="concert-tickets-page">
      <button
        className="concert-back-button"
        onClick={() => navigate(-1)}
      >
        ← {t.back}
      </button>

      <header className="concert-hero">
        <span className="concert-eyebrow">
          {t.eyebrow}
        </span>

        <h1>{t.title}</h1>

        <p>{t.subtitle}</p>
      </header>

      <section className="concert-fan-message">
        <span>💜</span>
        <h2>{t.motivationTitle}</h2>
        <p>{t.motivationText}</p>
      </section>

      <section className="concert-search-section">
        <h2>{t.searchTitle}</h2>
        <p>{t.searchDescription}</p>

        <div className="concert-search-box">
          <span>⌕</span>

          <input
            type="search"
            value={artist}
            onChange={(event) => {
              setArtist(event.target.value)
              setError('')
            }}
            onKeyDown={(event) => {
              if (event.key === 'Enter') {
                searchOfficialTickets()
              }
            }}
            placeholder={t.placeholder}
          />
        </div>

        {error && (
          <p className="concert-error">
            {error}
          </p>
        )}

        <button
          className="concert-search-button"
          onClick={searchOfficialTickets}
        >
          {t.searchButton}
        </button>
      </section>

      <footer className="concert-footer">
        <p>{t.footer}</p>
        <small>{t.footerSmall}</small>
      </footer>
    </main>
  )
}

export default ConcertTickets
