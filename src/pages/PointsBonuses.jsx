
import { useEffect, useState } from 'react'
import { supabase } from '../supabaseClient'
import './PointsBonuses.css'

const translations = {
  az: {
    back: '← Geri',
    title: 'Xallar və Bonuslar',
    community: '⭐ KPOP WORLD İCMA',
    description: 'Fan icmasının qazandığı xalları və medalları kəşf et.',
    loading: 'İştirakçılar yüklənir...',
    noMembers: 'Hələ heç bir iştirakçı yoxdur.',
    tryAgain: 'Yenidən cəhd et',
    points: 'xal',
    badges: 'Medallar',
    noBadges: 'Hələ medal yoxdur',
    bigFan: 'Big Fan'
  },
  en: {
    back: '← Back',
    title: 'Points & Bonuses',
    community: '⭐ KPOP WORLD COMMUNITY',
    description: 'Discover the points and badges earned by our fan community.',
    loading: 'Loading members...',
    noMembers: 'No members found yet.',
    tryAgain: 'Try again',
    points: 'points',
    badges: 'Badges',
    noBadges: 'No badges yet',
    bigFan: 'Big Fan'
  },
  ru: {
    back: '← Назад',
    title: 'Баллы и бонусы',
    community: '⭐ СООБЩЕСТВО KPOP WORLD',
    description: 'Узнайте, сколько баллов и медалей заработали участники сообщества.',
    loading: 'Загрузка участников...',
    noMembers: 'Пока участников нет.',
    tryAgain: 'Попробовать снова',
    points: 'баллов',
    badges: 'Медали',
    noBadges: 'Пока нет медалей',
    bigFan: 'Big Fan'
  },
  es: {
    back: '← Volver',
    title: 'Puntos y Bonificaciones',
    community: '⭐ COMUNIDAD KPOP WORLD',
    description: 'Descubre los puntos y las medallas obtenidos por la comunidad.',
    loading: 'Cargando miembros...',
    noMembers: 'Todavía no hay miembros.',
    tryAgain: 'Intentar de nuevo',
    points: 'puntos',
    badges: 'Medallas',
    noBadges: 'Todavía no hay medallas',
    bigFan: 'Big Fan'
  },
  ko: {
    back: '← 뒤로',
    title: '포인트 및 보너스',
    community: '⭐ KPOP WORLD 커뮤니티',
    description: '팬 커뮤니티 회원들이 획득한 포인트와 메달을 확인하세요.',
    loading: '회원 정보를 불러오는 중...',
    noMembers: '아직 회원이 없습니다.',
    tryAgain: '다시 시도',
    points: '포인트',
    badges: '메달',
    noBadges: '아직 메달이 없습니다',
    bigFan: 'Big Fan'
  }
}

function PointsBonuses() {
  const [members, setMembers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [language, setLanguage] = useState(() => {
    const savedLanguage = localStorage.getItem('kpop-world-language')
    return translations[savedLanguage] ? savedLanguage : 'en'
  })

  const t = translations[language] || translations.en

  useEffect(() => {
    loadMembers()

    const handleLanguageChange = () => {
      const savedLanguage = localStorage.getItem('kpop-world-language')
      setLanguage(
        translations[savedLanguage] ? savedLanguage : 'en'
      )
    }

    window.addEventListener('storage', handleLanguageChange)
    window.addEventListener('languageChanged', handleLanguageChange)

    return () => {
      window.removeEventListener('storage', handleLanguageChange)
      window.removeEventListener('languageChanged', handleLanguageChange)
    }
  }, [])

  const loadMembers = async () => {
    setLoading(true)
    setError('')

    const { data: profiles, error: profileError } = await supabase
      .from('member_profiles')
      .select('user_id, display_name')

    if (profileError) {
      setError(profileError.message)
      setLoading(false)
      return
    }

    const { data: scores, error: scoreError } = await supabase
      .from('game_scores')
      .select('user_id, score')

    if (scoreError) {
      setError(scoreError.message)
      setLoading(false)
      return
    }

    const { data: badges, error: badgeError } = await supabase
      .from('member_rewards')
      .select('user_id, badge_name')

    if (badgeError) {
      setError(badgeError.message)
      setLoading(false)
      return
    }

    const result = (profiles || []).map((profile) => {
      const memberScores = (scores || []).filter(
        (item) => item.user_id === profile.user_id
      )

      const memberBadges = (badges || []).filter(
        (item) => item.user_id === profile.user_id
      )

      return {
        user_id: profile.user_id,
        name: profile.display_name || 'K-pop Fan',
        points: memberScores.reduce(
          (total, item) => total + Number(item.score || 0),
          0
        ),
        hasPlayed: memberScores.length > 0,
        badges: memberBadges
          .map((item) => item.badge_name)
          .filter(Boolean)
      }
    })

    result.sort((a, b) => {
      if (b.points !== a.points) {
        return b.points - a.points
      }

      if (a.hasPlayed !== b.hasPlayed) {
        return Number(b.hasPlayed) - Number(a.hasPlayed)
      }

      return 0
    })

    setMembers(result)
    setLoading(false)
  }

  // Only members with at least one saved game result
  // can qualify for the Big Fan title.
  const playedMembers = members.filter((member) => member.hasPlayed)

  // The third-place score is the qualification threshold.
  // Everyone with the same or a higher score qualifies.
  const thirdPlaceScore =
    playedMembers.length >= 3
      ? playedMembers[2].points
      : null

  const getPlayedRank = (member) => {
    if (!member.hasPlayed) return null

    return playedMembers.filter(
      (item) => item.points > member.points
    ).length + 1
  }

  const qualifiesForBigFan = (member) => {
    if (!member.hasPlayed) return false

    if (playedMembers.length <= 3) return true

    return member.points >= thirdPlaceScore
  }

  const getMedal = (rank) => {
    if (rank === 1) return '👑'
    if (rank === 2) return '🥈'
    if (rank === 3) return '🥉'
    return null
  }

  return (
    <main className="points-page">
      <button
        className="points-back"
        onClick={() => window.history.back()}
      >
        {t.back}
      </button>

      <header className="points-header">
        <span>{t.community}</span>
        <h1>{t.title}</h1>
        <p>{t.description}</p>
      </header>

      {loading && (
        <p className="points-status">{t.loading}</p>
      )}

      {error && (
        <div className="points-error">
          {error}
          <button onClick={loadMembers}>{t.tryAgain}</button>
        </div>
      )}

      {!loading && !error && members.length === 0 && (
        <p className="points-status">{t.noMembers}</p>
      )}

      {!loading && !error && members.length > 0 && (
        <section className="points-list">
          {members.map((member, index) => {
            const rank = getPlayedRank(member)
            const isBigFan = qualifiesForBigFan(member)
            const medal = isBigFan ? getMedal(rank) : null

            return (
              <article
                className="points-member"
                key={member.user_id}
              >
                <div className="points-rank">
                  {medal || `#${index + 1}`}
                </div>

                <div className="points-member-info">
                  <h2>
                    {member.name}

                    <span
                      className="big-fan"
                      style={{
                        color: isBigFan ? '#218838' : '#dc3545'
                      }}
                    >
                      {t.bigFan}
                    </span>
                  </h2>

                  <p className="points-total">
                    ⭐ {member.points} {t.points}
                  </p>

                  <div className="points-rewards">
                    <span>
                      🏅 {t.badges}: {member.badges.length
                        ? member.badges.join(', ')
                        : t.noBadges}
                    </span>
                  </div>
                </div>
              </article>
            )
          })}
        </section>
      )}
    </main>
  )
}

export default PointsBonuses
