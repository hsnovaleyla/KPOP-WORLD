import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './ConcertTickets.css'

const i18n = {
  az: {
    back: '← Geri',
    eyebrow: 'K-pop world canlı tədbirlər',
    title: 'Konsert biletləri',
    inspiration: 'Canlı səhnənin enerjisini hiss et, yerini indi tut və sevdiyin artistlərlə unudulmaz gecədən ləzzət al!',
    searchTitle: 'Sevimli qrupunun və ya artistinin konsertlərinə bilet al',
    placeholder: 'Zəhmət olmasa K-pop qrupunun və ya artistin adını daxil et...',
    searchButton: 'Rəsmi biletləri axtar →',
    emptyError: 'Zəhmət olmasa K-pop qrupunun və ya artistin adını daxil et.'
  },
  en: {
    back: '← Back',
    eyebrow: 'K-pop world live events',
    title: 'Concert Tickets',
    inspiration: 'Feel the roar of the live stage, claim your spot now, and enjoy an unforgettable night with your favourite artists!',
    searchTitle: 'Get tickets to your favourite group or artist concerts',
    placeholder: 'Please enter a K-pop group or artist name...',
    searchButton: 'Search Official Tickets →',
    emptyError: 'Please enter a K-pop group or artist name.'
  },
  ko: {
    back: '← 뒤로',
    eyebrow: 'K-pop world 라이브 이벤트',
    title: '콘서트 티켓',
    inspiration: '현장 무대의 열기를 느끼고 지금 자리를 잡아 좋아하는 아티스트와 잊지 못할 밤을 마음껏 즐기세요!',
    searchTitle: '좋아하는 그룹이나 아티스트 콘서트 티켓 예매하기',
    placeholder: 'K-pop 그룹 또는 아티스트 이름을 입력하세요...',
    searchButton: '공식 티켓 검색 →',
    emptyError: 'K-pop 그룹 또는 아티스트 이름을 입력하세요.'
  },
  es: {
    back: '← Atrás',
    eyebrow: 'K-pop world eventos en vivo',
    title: 'Entradas de conciertos',
    inspiration: '¡Siente la energía del escenario en vivo, asegura tu lugar ahora y disfruta de una noche inolvidable con tus artistas favoritos!',
    searchTitle: 'Compra entradas para los conciertos de tu grupo o artista favorito',
    placeholder: 'Por favor, introduce el nombre de un grupo o artista de K-pop...',
    searchButton: 'Buscar entradas oficiales →',
    emptyError: 'Por favor, introduce el nombre de un grupo o artista de K-pop.'
  },
  ru: {
    back: '← Назад',
    eyebrow: 'K-pop world живые события',
    title: 'Билеты на концерты',
    inspiration: 'Почувствуйте драйв живой сцены, займите место прямо сейчас и насладитесь незабываемой ночью с любимыми артистами!',
    searchTitle: 'Купите билеты на концерты любимой группы или артиста',
    placeholder: 'Пожалуйста, введите название K-pop группы или артиста...',
    searchButton: 'Искать официальные билеты →',
    emptyError: 'Пожалуйста, введите название K-pop группы или артиста.'
  }
}

const detectLanguage = () => {
  const selectEl = document.querySelector('select.language-select, select[aria-label*="language" i], select')
  const candidates = [
    selectEl?.value,
    localStorage.getItem('kpop-world-language'),
    localStorage.getItem('lang'),
    localStorage.getItem('language'),
    localStorage.getItem('kpop_lang'),
    localStorage.getItem('selectedLanguage'),
    localStorage.getItem('appLanguage'),
    document.documentElement.lang
  ].filter(Boolean)

  for (const val of candidates) {
    const code = String(val).trim().slice(0, 2).toLowerCase()
    if (i18n[code]) return code
  }
  return 'az'
}

const ConcertTickets = () => {
  const navigate = useNavigate()
  const [lang, setLang] = useState(detectLanguage)
  const [artist, setArtist] = useState('')
  const [error, setError] = useState('')

  const t = i18n[lang] || i18n.az

  useEffect(() => {
    const syncLang = () => {
      const next = detectLanguage()
      setLang(prev => (prev === next ? prev : next))
    }

    syncLang()
    window.addEventListener('storage', syncLang)
    window.addEventListener('change', syncLang)
    window.addEventListener('languagechange', syncLang)
    window.addEventListener('langchange', syncLang)

    const observer = new MutationObserver(syncLang)
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['lang']
    })

    const timer = setInterval(syncLang, 250)

    return () => {
      window.removeEventListener('storage', syncLang)
      window.removeEventListener('change', syncLang)
      window.removeEventListener('languagechange', syncLang)
      window.removeEventListener('langchange', syncLang)
      observer.disconnect()
      clearInterval(timer)
    }
  }, [])

  const searchOfficialTickets = () => {
    const artistName = artist.trim()

    if (!artistName) {
      setError(t.emptyError)
      return
    }

    const ticketUrl = `https://www.ticketmaster.com/search?q=${encodeURIComponent(artistName)}`

    window.open(ticketUrl, '_blank', 'noopener,noreferrer')
    setError('')
  }

  return (
    <main className="concert-tickets-page">
      <div className="concert-side-stage concert-side-left" aria-hidden="true">
        <span className="concert-green-flower flower-top">❀</span>
        <span className="concert-green-flower flower-bottom-a">✿</span>
        <span className="concert-green-flower flower-bottom-b">❁</span>
      </div>

      <div className="concert-side-stage concert-side-right" aria-hidden="true">
        <span className="concert-green-flower flower-top">❀</span>
        <span className="concert-green-flower flower-bottom-a">✿</span>
        <span className="concert-green-flower flower-bottom-b">❁</span>
      </div>

      <button
        type="button"
        className="concert-back-button"
        onClick={() => navigate(-1)}
      >
        {t.back}
      </button>

      <header className="concert-hero">
        <span className="concert-eyebrow">{t.eyebrow}</span>
        <h1>{t.title}</h1>
        <p className="concert-inspiration-text">{t.inspiration}</p>
      </header>

      <section className="concert-search-section">
        <h2>{t.searchTitle}</h2>

        <div className="concert-search-box">
          <span>⌕</span>
          <input
            type="text"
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
          <p className="concert-error">{error}</p>
        )}

        <button
          type="button"
          className="concert-search-button"
          onClick={searchOfficialTickets}
        >
          {t.searchButton}
        </button>
      </section>
    </main>
  )
}

export default ConcertTickets