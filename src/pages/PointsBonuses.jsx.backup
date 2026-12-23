import { useEffect, useState, useCallback } from 'react'
import { supabase } from '../supabaseClient'
import './PointsBonuses.css'

const translations = {
  az: {
    back: '← Geri',
    badge: '★ KPOP DÜNYASI İCMASI',
    title: 'Xallar və bonuslar',
    subtitle: 'Fan icmasının qazandığı xalları və medalları kəşf et',
    loading: 'Üzvlər yüklənir...',
    loginRequired: 'Hesab yaratmadan daxil ola bilməzsiniz',
    empty: 'Hələ oyun oynayan yoxdur',
    defaultFan: 'K-pop Fan',
    pointsLabel: 'xal',
    badgesLabel: 'Medallar',
    noBadges: 'Hələ medal yoxdur',
    bigFan: 'Böyük Fan'
  },
  en: {
    back: '← Back',
    badge: '★ KPOP WORLD COMMUNITY',
    title: 'Points & Bonuses',
    subtitle: 'Discover the points and badges earned by our fan community.',
    loading: 'Loading members...',
    loginRequired: 'You cannot enter without creating an account',
    empty: 'Nobody has played a game yet',
    defaultFan: 'K-pop Fan',
    pointsLabel: 'points',
    badgesLabel: 'Badges',
    noBadges: 'No badges yet',
    bigFan: 'Big Fan'
  },
  ko: {
    back: '← 뒤로',
    badge: '★ KPOP 월드 커뮤니티',
    title: '포인트 및 보너스',
    subtitle: '팬 커뮤니티가 획득한 포인트와 배지를 확인하세요.',
    loading: '회원 불러오는 중...',
    loginRequired: '계정을 만들지 않고는 입장할 수 없습니다',
    empty: '아직 게임을 플레이한 사람이 없습니다',
    defaultFan: 'K-pop 팬',
    pointsLabel: '포인트',
    badgesLabel: '배지',
    noBadges: '아직 배지가 없습니다',
    bigFan: '빅 팬'
  },
  es: {
    back: '← Atrás',
    badge: '★ COMUNIDAD KPOP WORLD',
    title: 'Puntos y Bonos',
    subtitle: 'Descubre los puntos y medallas ganados por nuestra comunidad fan.',
    loading: 'Cargando miembros...',
    loginRequired: 'No puedes entrar sin crear una cuenta',
    empty: 'Todavía nadie ha jugado',
    defaultFan: 'Fan de K-pop',
    pointsLabel: 'puntos',
    badgesLabel: 'Medallas',
    noBadges: 'Aún no hay medallas',
    bigFan: 'Gran Fan'
  },
  ru: {
    back: '← Назад',
    badge: '★ СООБЩЕСТВО KPOP WORLD',
    title: 'Баллы и бонусы',
    subtitle: 'Узнайте о баллах и значках, заработанных нашим фан-сообществом.',
    loading: 'Загрузка участников...',
    loginRequired: 'Вы не можете войти без создания аккаунта',
    empty: 'Пока никто не сыграл в игру',
    defaultFan: 'K-pop фанат',
    pointsLabel: 'баллов',
    badgesLabel: 'Значки',
    noBadges: 'Значков пока нет',
    bigFan: 'Главный фанат'
  }
}

function PointsBonuses() {
  const [user, setUser] = useState(null)
  const [authChecked, setAuthChecked] = useState(false)
  const [members, setMembers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [language, setLanguage] = useState('az')

  const t = translations[language] || translations.az

  useEffect(() => {
    const syncLang = () => {
      const savedLanguage =
        localStorage.getItem('kpop-world-language') ||
        localStorage.getItem('kpopLanguage')

      if (savedLanguage && translations[savedLanguage]) {
        setLanguage(savedLanguage)
      }
    }

    syncLang()
    window.addEventListener('storage', syncLang)
    const interval = setInterval(syncLang, 300)

    supabase.auth.getUser().then(({ data }) => {
      setUser(data?.user || null)
      setAuthChecked(true)
    })

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user || null)
        setAuthChecked(true)
      }
    )

    return () => {
      window.removeEventListener('storage', syncLang)
      clearInterval(interval)
      listener.subscription.unsubscribe()
    }
  }, [])

  const loadMembers = useCallback(async () => {
    setLoading(true)
    setError('')

    const { data: scores, error: scoreError } = await supabase
      .from('game_scores')
      .select('user_id, score')

    if (scoreError) {
      setError(t.loginRequired)
      setLoading(false)
      return
    }

    let localScores = []
    try {
      const saved = JSON.parse(
        localStorage.getItem('kpop_world_weekly_scores_v1') || '{}'
      )
      localScores = Object.entries(saved).flatMap(([userId, entries]) =>
        (Array.isArray(entries) ? entries : []).map((item) => ({
          user_id: userId,
          score: Number(item.score) || 0
        }))
      )
    } catch {
      localScores = []
    }

    const allScores = [...(scores || [])]
    localScores.forEach((localItem) => {
      const exists = allScores.some(
        (item) => item.user_id === localItem.user_id
      )
      if (!exists) allScores.push(localItem)
    })

    const playedUserIds = [
      ...new Set(allScores.map((item) => item.user_id).filter(Boolean))
    ]

    if (playedUserIds.length === 0) {
      setMembers([])
      setLoading(false)
      return
    }

    const { data: profiles, error: profileError } = await supabase
      .from('profiles')
      .select('auth_user_id, username')
      .in('auth_user_id', playedUserIds)

    if (profileError) {
      setError(t.loginRequired)
      setLoading(false)
      return
    }

    const { data: badges, error: badgeError } = await supabase
      .from('member_rewards')
      .select('user_id, badge_name')
      .in('user_id', playedUserIds)

    if (badgeError) {
      setError(t.loginRequired)
      setLoading(false)
      return
    }

    const result = playedUserIds.map((userId) => {
      const profile = (profiles || []).find(
        (item) => item.auth_user_id === userId
      )

      const memberScores = allScores.filter(
        (item) => item.user_id === userId
      )

      const memberBadges = (badges || []).filter(
        (item) => item.user_id === userId
      )

      return {
        user_id: userId,
        name: profile?.username || t.defaultFan,
        points: memberScores.reduce(
          (total, item) => total + Number(item.score || 0),
          0
        ),
        badges: memberBadges
          .map((item) => item.badge_name)
          .filter(Boolean)
      }
    })

    result.sort((a, b) => b.points - a.points)
    setMembers(result)
    setLoading(false)
  }, [t.defaultFan, t.loginRequired])

  useEffect(() => {
    if (!authChecked) return

    if (!user) {
      setMembers([])
      setError(t.loginRequired)
      setLoading(false)
      return
    }

    loadMembers()
  }, [authChecked, user, loadMembers, t.loginRequired])

  return (
    <main className="points-page">
      <button
        className="points-back"
        onClick={() => window.history.back()}
      >
        {t.back}
      </button>

      <header className="points-header">
        <span>🏆 {t.badge.replace(/^[^A-Za-z가-힣А-Яа-я]+/, '')} 🏆</span>
        <h1>{t.title}</h1>
        <p>{t.subtitle}</p>
      </header>

      {loading && <p className="points-status">{t.loading}</p>}

      {!loading && error && (
        <div className="points-error">
          {error}
        </div>
      )}

      {!loading && !error && members.length === 0 && (
        <p className="points-status">{t.empty}</p>
      )}

      {!loading && !error && members.length > 0 && (
        <section className="points-list">
          {members.map((member, index) => (
            <article className="points-member" key={member.user_id}>
              <div className="points-rank">
                {index < 3 ? ['🥇', '🥈', '🥉'][index] : `#${index + 1}`}
              </div>

              <div className="points-member-info">
                <h2>
                  {member.name}
                  {index < 3 && <span className="big-fan">{t.bigFan}</span>}
                </h2>

                <p className="points-total">
                  ⭐ {member.points} {t.pointsLabel}
                </p>

                <div className="points-rewards">
                  <span>
                    🏅 {t.badgesLabel}:{' '}
                    {member.badges.length
                      ? member.badges.join(', ')
                      : t.noBadges}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </section>
      )}
    </main>
  )
}

export default PointsBonuses