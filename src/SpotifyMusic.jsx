
import { useState } from 'react'
import './SpotifyMusic.css'

const translations = {
  az: {
    label: 'SƏNİN MUSİQİ DÜNYAN',
    title: 'K-pop musiqisini kəşf et',
    description: 'Populyar K-pop qruplarını kəşf et və Spotify-da istənilən artisti, mahnını və ya albomu axtar.',
    topGroups: 'Ən populyar 3 K-pop qrupu',
    about: 'Haqqında',
    closeAbout: 'Məlumatı bağla',
    debut: 'Debüt tarixi:',
    membersCount: 'Üzvlərin sayı:',
    members: 'Üzvlər',
    aboutGroup: 'Qrup haqqında',
    searchTitle: 'Spotify-da axtar',
    searchDescription: 'İstənilən K-pop qrupu, artist, mahnı və ya albomu axtar.',
    placeholder: 'İstənilən mahnı, artist və ya qrup axtar...',
    searchButton: 'Musiqi axtar',
    recent: 'Son axtarışlar',
    clear: 'Tarixçəni təmizlə',
    listen: 'Spotify vasitəsilə dinlə',
    listenDescription: 'Sevimli musiqilərini kəşf etmək və dinləmək üçün Spotify-ı aç.',
    openSpotify: 'Spotify-ı aç',
    btsFact: 'BTS musiqisi, güclü səhnə çıxışları və mənalı mesajları ilə tanınan Cənubi Koreya qrupudur. Qrupun dünya üzrə ARMY adlı fan icması var.',
    blackpinkFact: 'BLACKPINK fərqli musiqisi, modaya təsiri və enerjili səhnə çıxışları ilə tanınan dünyaca məşhur qız qrupudur. Onların fanları BLINK adlanır.',
    strayKidsFact: 'Stray Kids güclü səhnə çıxışları, musiqilərinin hazırlanmasında və yazılmasında iştirakı ilə tanınır. Onların fan icması STAY adlanır.'
  },

  en: {
    label: 'YOUR MUSIC WORLD',
    title: 'Discover K-pop Music',
    description: 'Discover popular K-pop groups and search for any artist, song or album directly on Spotify.',
    topGroups: 'Top 3 K-pop Groups',
    about: 'About',
    closeAbout: 'Close About',
    debut: 'Debut:',
    membersCount: 'Number of members:',
    members: 'Members',
    aboutGroup: 'About the group',
    searchTitle: 'Search on Spotify',
    searchDescription: 'Search for any K-pop group, artist, song or album.',
    placeholder: 'Search any song, artist or group...',
    searchButton: 'Search Music',
    recent: 'Recently Searched',
    clear: 'Clear History',
    listen: 'Listen through Spotify',
    listenDescription: 'Open Spotify to discover and listen to your favorite music.',
    openSpotify: 'Open Spotify',
    btsFact: 'BTS is a South Korean group known for its music, powerful performances and meaningful messages. The group has a worldwide fanbase called ARMY.',
    blackpinkFact: 'BLACKPINK is a globally popular girl group known for its distinctive music, fashion influence and energetic performances. Their fans are called BLINKs.',
    strayKidsFact: 'Stray Kids are known for their powerful performances and involvement in producing and writing their music. Their fan community is called STAY.'
  },

  ko: {
    label: '나만의 음악 세계',
    title: '케이팝 음악 발견하기',
    description: '인기 케이팝 그룹을 알아보고 Spotify에서 아티스트, 노래 또는 앨범을 검색하세요.',
    topGroups: '인기 케이팝 그룹 TOP 3',
    about: '그룹 소개',
    closeAbout: '소개 닫기',
    debut: '데뷔일:',
    membersCount: '멤버 수:',
    members: '멤버',
    aboutGroup: '그룹에 대하여',
    searchTitle: 'Spotify에서 검색하기',
    searchDescription: '케이팝 그룹, 아티스트, 노래 또는 앨범을 검색하세요.',
    placeholder: '노래, 아티스트 또는 그룹 검색...',
    searchButton: '음악 검색',
    recent: '최근 검색',
    clear: '검색 기록 삭제',
    listen: 'Spotify로 음악 듣기',
    listenDescription: '좋아하는 음악을 발견하고 감상하려면 Spotify를 열어보세요.',
    openSpotify: 'Spotify 열기',
    btsFact: 'BTS는 음악, 강렬한 퍼포먼스와 의미 있는 메시지로 잘 알려진 대한민국의 그룹입니다. 전 세계에 ARMY라는 팬덤이 있습니다.',
    blackpinkFact: 'BLACKPINK는 독특한 음악, 패션에 대한 영향력과 에너지 넘치는 퍼포먼스로 세계적으로 유명한 걸그룹입니다. 팬들은 BLINK라고 불립니다.',
    strayKidsFact: 'Stray Kids는 강렬한 퍼포먼스와 음악 제작 및 작사에 직접 참여하는 것으로 잘 알려져 있습니다. 팬덤 이름은 STAY입니다.'
  },

  es: {
    label: 'TU MUNDO MUSICAL',
    title: 'Descubre la música K-pop',
    description: 'Descubre grupos populares de K-pop y busca artistas, canciones o álbumes directamente en Spotify.',
    topGroups: 'Los 3 grupos de K-pop más populares',
    about: 'Acerca del grupo',
    closeAbout: 'Cerrar información',
    debut: 'Fecha de debut:',
    membersCount: 'Número de miembros:',
    members: 'Miembros',
    aboutGroup: 'Sobre el grupo',
    searchTitle: 'Buscar en Spotify',
    searchDescription: 'Busca cualquier grupo de K-pop, artista, canción o álbum.',
    placeholder: 'Busca una canción, artista o grupo...',
    searchButton: 'Buscar música',
    recent: 'Búsquedas recientes',
    clear: 'Borrar historial',
    listen: 'Escuchar a través de Spotify',
    listenDescription: 'Abre Spotify para descubrir y escuchar tu música favorita.',
    openSpotify: 'Abrir Spotify',
    btsFact: 'BTS es un grupo surcoreano conocido por su música, sus poderosas actuaciones y sus mensajes significativos. Su comunidad mundial de fans se llama ARMY.',
    blackpinkFact: 'BLACKPINK es un grupo femenino de fama mundial conocido por su música distintiva, su influencia en la moda y sus actuaciones llenas de energía. Sus fans se llaman BLINKs.',
    strayKidsFact: 'Stray Kids es conocido por sus actuaciones enérgicas y por participar en la producción y composición de su música. Su comunidad de fans se llama STAY.'
  },

  ru: {
    label: 'ТВОЙ МУЗЫКАЛЬНЫЙ МИР',
    title: 'Открой для себя K-pop музыку',
    description: 'Открывай популярные K-pop группы и ищи артистов, песни или альбомы прямо в Spotify.',
    topGroups: 'Топ-3 популярных K-pop групп',
    about: 'О группе',
    closeAbout: 'Закрыть информацию',
    debut: 'Дата дебюта:',
    membersCount: 'Количество участников:',
    members: 'Участники',
    aboutGroup: 'Информация о группе',
    searchTitle: 'Поиск в Spotify',
    searchDescription: 'Ищи любую K-pop группу, артиста, песню или альбом.',
    placeholder: 'Поиск песни, артиста или группы...',
    searchButton: 'Искать музыку',
    recent: 'Недавние поисковые запросы',
    clear: 'Очистить историю',
    listen: 'Слушать через Spotify',
    listenDescription: 'Открой Spotify, чтобы находить и слушать любимую музыку.',
    openSpotify: 'Открыть Spotify',
    btsFact: 'BTS — южнокорейская группа, известная своей музыкой, мощными выступлениями и значимыми посланиями. Их мировое фан-сообщество называется ARMY.',
    blackpinkFact: 'BLACKPINK — всемирно известная женская группа, популярная благодаря своей особенной музыке, влиянию на моду и энергичным выступлениям. Их поклонников называют BLINKs.',
    strayKidsFact: 'Stray Kids известны мощными выступлениями и участием в создании и написании своей музыки. Их фан-сообщество называется STAY.'
  }
}

const kpopGroups = [
  {
    name: 'BTS',
    debut: {
      az: '13 iyun 2013',
      en: 'June 13, 2013',
      ko: '2013년 6월 13일',
      es: '13 de junio de 2013',
      ru: '13 июня 2013 года'
    },
    members: ['RM', 'Jin', 'SUGA', 'j-hope', 'Jimin', 'V', 'Jungkook'],
    factKey: 'btsFact'
  },
  {
    name: 'BLACKPINK',
    debut: {
      az: '8 avqust 2016',
      en: 'August 8, 2016',
      ko: '2016년 8월 8일',
      es: '8 de agosto de 2016',
      ru: '8 августа 2016 года'
    },
    members: ['Jisoo', 'Jennie', 'Rosé', 'Lisa'],
    factKey: 'blackpinkFact'
  },
  {
    name: 'Stray Kids',
    debut: {
      az: '25 mart 2018',
      en: 'March 25, 2018',
      ko: '2018년 3월 25일',
      es: '25 de marzo de 2018',
      ru: '25 марта 2018 года'
    },
    members: ['Bang Chan', 'Lee Know', 'Changbin', 'Hyunjin', 'HAN', 'Felix', 'Seungmin', 'I.N'],
    factKey: 'strayKidsFact'
  }
]

export default function SpotifyMusic({ language = 'az' }) {
  const t = translations[language] || translations.az

  const [query, setQuery] = useState('')
  const [activeGroup, setActiveGroup] = useState(null)

  const [recentSearches, setRecentSearches] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem('kpop-music-searches') || '[]'
      )
    } catch {
      return []
    }
  })

  const searchSpotify = (searchText) => {
    const value = searchText.trim()

    if (!value) return

    const updated = [
      value,
      ...recentSearches.filter(
        item => item.toLowerCase() !== value.toLowerCase()
      )
    ].slice(0, 8)

    setRecentSearches(updated)

    localStorage.setItem(
      'kpop-music-searches',
      JSON.stringify(updated)
    )

    window.open(
      `https://open.spotify.com/search/${encodeURIComponent(value)}`,
      '_blank',
      'noopener,noreferrer'
    )

    setQuery(value)
  }

  const handleSearch = (e) => {
    e.preventDefault()
    searchSpotify(query)
  }

  const removeRecentSearch = (searchToRemove) => {
    const updated = recentSearches.filter(
      item => item !== searchToRemove
    )

    setRecentSearches(updated)

    localStorage.setItem(
      'kpop-music-searches',
      JSON.stringify(updated)
    )
  }

  const clearRecentSearches = () => {
    setRecentSearches([])
    localStorage.removeItem('kpop-music-searches')
  }

  return (
    <section className="home-section music-section" id="music">
      <span className="section-label">{t.label}</span>

      <h2>{t.title}</h2>

      <p className="section-description">
        {t.description}
      </p>

      <div className="music-featured-groups">
        <h3>{t.topGroups}</h3>

        <div className="music-group-cards">
          {kpopGroups.map(group => (
            <article className="music-group-card" key={group.name}>
              <h4>{group.name}</h4>

              <button
                type="button"
                onClick={() =>
                  setActiveGroup(
                    activeGroup === group.name ? null : group.name
                  )
                }
              >
                {activeGroup === group.name ? t.closeAbout : t.about}
              </button>

              {activeGroup === group.name && (
                <div className="music-group-about">
                  <p>
                    <strong>{t.debut}</strong> {group.debut[language] || group.debut.az}
                  </p>

                  <p>
                    <strong>{t.membersCount}</strong>{' '}
                    {group.members.length}
                  </p>

                  <h5>{t.members}</h5>

                  <ul>
                    {group.members.map(member => (
                      <li key={member}>{member}</li>
                    ))}
                  </ul>

                  <h5>{t.aboutGroup}</h5>

                  <p>{t[group.factKey]}</p>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>

      <div className="music-search-section">
        <h3>{t.searchTitle}</h3>

        <p>{t.searchDescription}</p>

        <form className="music-search" onSubmit={handleSearch}>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.placeholder}
            maxLength={100}
          />

          <button type="submit">
            {t.searchButton}
          </button>
        </form>
      </div>

      {recentSearches.length > 0 && (
        <div className="music-recent-searches">
          <h3>{t.recent}</h3>

          <div className="music-group-list">
            {recentSearches.map((item, index) => (
              <div
                key={`${item}-${index}`}
                className="music-history-item"
                style={{
                  position: 'relative',
                  display: 'inline-flex',
                  alignItems: 'center'
                }}
              >
                <button
                  type="button"
                  onClick={() => searchSpotify(item)}
                  style={{
                    padding: '9px 34px 9px 15px',
                    border: '1px solid #ded2eb',
                    borderRadius: '20px',
                    background: '#f5f0fb',
                    color: '#55456f',
                    cursor: 'pointer'
                  }}
                >
                  {item}
                </button>

                <button
                  type="button"
                  onClick={() => removeRecentSearch(item)}
                  aria-label={`Remove ${item} from search history`}
                  title="Remove this search"
                  style={{
                    position: 'absolute',
                    top: '2px',
                    right: '7px',
                    background: 'transparent',
                    border: 'none',
                    color: '#176B36',
                    fontSize: '22px',
                    fontWeight: 'bold',
                    lineHeight: '20px',
                    padding: '0',
                    cursor: 'pointer',
                    zIndex: 2
                  }}
                >
                  ×
                </button>
              </div>
            ))}
          </div>

          <button
            type="button"
            className="music-clear-history"
            onClick={clearRecentSearches}
          >
            {t.clear}
          </button>
        </div>
      )}

      <div className="spotify-player">
        <h3>{t.listen}</h3>

        <p>{t.listenDescription}</p>

        <a
          href="https://open.spotify.com/"
          target="_blank"
          rel="noreferrer"
        >
          {t.openSpotify}
        </a>
      </div>
    </section>
  )
}
