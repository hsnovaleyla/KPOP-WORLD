import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabaseClient'
import './WeeklyWinner.css'



const i18n = {
  az: {
    back: '← Geri',
    titleText: 'Həftənin qalibləri',
    sundayNote: 'Hər həftənin qalibi bazar günü təyin olunur.',
    notWinnerSunday: 'Bu həftə üçün hələ qalib müəyyən edilməyib.',
    noPlayers: 'Bu həftə hələ heç kim oyun oynamayıb.',
    loading: 'Yüklənir...',
    congrats: 'Təbriklər!',
    shareBtn: 'Paylaş',
    sharingBtn: 'Paylaşılır...',
    shareWithGroups: 'Fan qrupları ilə paylaş',
    groupInputPlaceholder: 'Hansı fan qrupu ilə paylaşmaq istəyirsən? Qrup adını yaz...',
    addGroupBtn: 'Əlavə et',
    noMatchingGroups: 'Uyğun fan qrupu tapılmadı.',
    selectedCount: (n) => `${n} qrup seçildi`,
    loadError: 'Qalibi yükləmək mümkün olmadı.',
    loginFirst: 'Zəhmət olmasa əvvəlcə daxil ol.',
    shareError: (msg) => `Paylaşmaq mümkün olmadı: ${msg}`,
    shareSuccess: (n) => `Qalib ${n} fan qrupunda uğurla paylaşıldı!`,
    pointsUnit: 'xal'
  },
  en: {
    back: '← Back',
    titleText: 'Weekly Winner',
    sundayNote: 'Each week’s winner is determined on Sunday.',
    notWinnerSunday: 'No winner has been determined for this week yet.',
    noPlayers: 'Nobody has played a game this week yet.',
    loading: 'Loading...',
    congrats: 'Congratulations!',
    shareBtn: 'Share',
    sharingBtn: 'Sharing...',
    shareWithGroups: 'Share with Fan Groups',
    groupInputPlaceholder: 'Which fan group do you want to share with? Type a group name...',
    addGroupBtn: 'Add',
    noMatchingGroups: 'No matching fan groups found.',
    selectedCount: (n) => `${n} group(s) selected`,
    loadError: 'Could not load the winner.',
    loginFirst: 'Please log in first.',
    shareError: (msg) => `Could not share the winner: ${msg}`,
    shareSuccess: (n) => `Winner shared successfully in ${n} fan group(s)!`,
    pointsUnit: 'points'
  },
  ko: {
    back: '← 뒤로',
    titleText: '주간 우승자',
    sundayNote: '매주 우승자는 일요일에 결정됩니다.',
    notWinnerSunday: '이번 주 우승자는 아직 결정되지 않았습니다.',
    noPlayers: '이번 주에는 아직 아무도 게임을 하지 않았습니다.',
    loading: '불러오는 중...',
    congrats: '축하합니다!',
    shareBtn: '공유',
    sharingBtn: '공유 중...',
    shareWithGroups: '팬 그룹과 공유하기',
    groupInputPlaceholder: '어떤 팬 그룹과 공유할까요? 그룹 이름을 입력하세요...',
    addGroupBtn: '추가',
    noMatchingGroups: '일치하는 팬 그룹이 없습니다.',
    selectedCount: (n) => `${n}개 그룹 선택됨`,
    loadError: '우승자를 불러올 수 없습니다.',
    loginFirst: '먼저 로그인해 주세요.',
    shareError: (msg) => `공유할 수 없습니다: ${msg}`,
    shareSuccess: (n) => `${n}개 팬 그룹에 우승자가 공유되었습니다!`,
    pointsUnit: '점'
  },
  es: {
    back: '← Atrás',
    titleText: 'Ganador semanal',
    sundayNote: 'El ganador de cada semana se determina el domingo.',
    notWinnerSunday: 'Aún no se ha determinado el ganador de esta semana.',
    noPlayers: 'Nadie ha jugado todavía esta semana.',
    loading: 'Cargando...',
    congrats: '¡Felicidades!',
    shareBtn: 'Compartir',
    sharingBtn: 'Compartiendo...',
    shareWithGroups: 'Compartir con grupos de fans',
    groupInputPlaceholder: '¿Con qué grupo de fans quieres compartir? Escribe el nombre...',
    addGroupBtn: 'Añadir',
    noMatchingGroups: 'No se encontraron grupos de fans.',
    selectedCount: (n) => `${n} grupo(s) seleccionado(s)`,
    loadError: 'No se pudo cargar el ganador.',
    loginFirst: 'Inicia sesión primero.',
    shareError: (msg) => `No se pudo compartir al ganador: ${msg}`,
    shareSuccess: (n) => `¡Ganador compartido en ${n} grupo(s) de fans!`,
    pointsUnit: 'puntos'
  },
  ru: {
    back: '← Назад',
    titleText: 'Победитель недели',
    sundayNote: 'Победитель каждой недели определяется в воскресенье.',
    notWinnerSunday: 'Победитель этой недели ещё не определён.',
    noPlayers: 'На этой неделе ещё никто не играл.',
    loading: 'Загрузка...',
    congrats: 'Поздравляем!',
    shareBtn: 'Поделиться',
    sharingBtn: 'Публикация...',
    shareWithGroups: 'Поделиться с фан-группами',
    groupInputPlaceholder: 'С какой фан-группой хотите поделиться? Введите название...',
    addGroupBtn: 'Добавить',
    noMatchingGroups: 'Подходящие фан-группы не найдены.',
    selectedCount: (n) => `Выбрано групп: ${n}`,
    loadError: 'Не удалось загрузить победителя.',
    loginFirst: 'Сначала войдите в аккаунт.',
    shareError: (msg) => `Не удалось поделиться победителем: ${msg}`,
    shareSuccess: (n) => `Победитель опубликован в фан-группах (${n})!`,
    pointsUnit: 'очков'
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

const getWeekCycleInfo = () => {
  const now = new Date()
  const day = now.getDay() // 0 = Sunday
  const isSunday = day === 0

  const monday = new Date(now)
  monday.setDate(now.getDate() - (isSunday ? 6 : day - 1))
  monday.setHours(0, 0, 0, 0)

  const year = monday.getFullYear()
  const month = String(monday.getMonth() + 1).padStart(2, '0')
  const date = String(monday.getDate()).padStart(2, '0')
  const currentWeekKey = `${year}-${month}-${date}`

  return { currentWeekKey, isSunday }
}



export default function WeeklyWinner() {
  const navigate = useNavigate()
  const [lang, setLang] = useState(detectLanguage)
  const [isSunday, setIsSunday] = useState(() => getWeekCycleInfo().isSunday)
  const [isCurrentUserWinner, setIsCurrentUserWinner] = useState(false)
  const [winner, setWinner] = useState(null)
  const [hasPlayers, setHasPlayers] = useState(false)
  const [groups, setGroups] = useState([])
  const [selectedGroups, setSelectedGroups] = useState([])
  const [groupQuery, setGroupQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const [sharing, setSharing] = useState(false)
  const [message, setMessage] = useState('')
  const [fireworkBurst, setFireworkBurst] = useState(false)

  const t = i18n[lang] || i18n.az

  useEffect(() => {
    const syncLang = () => {
      const next = detectLanguage()
      setLang(prev => (prev === next ? prev : next))
      setIsSunday(getWeekCycleInfo().isSunday)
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

  async function loadWinnerAndGroups() {
    setLoading(true)
    setMessage('')
    setIsCurrentUserWinner(false)
    setWinner(null)

    try {
      const { currentWeekKey, isSunday: sundayNow } = getWeekCycleInfo()
      setIsSunday(sundayNow)

      const { data: authData } = await supabase.auth.getUser()
      const user = authData?.user || null

      if (sundayNow && user) {
        const { error: announcementError } = await supabase.rpc(
          'announce_weekly_winner',
          { p_week_key: currentWeekKey }
        )

        if (announcementError) {
          console.error(
            'Weekly winner notification error:',
            announcementError
          )
        }
      }

      const { data: scoreData, error: scoreError } = await supabase
        .from('game_scores')
        .select('user_id, group_id, game_id, week_key, score')
        .eq('week_key', currentWeekKey)

      if (scoreError) throw scoreError

      const dbScores = Array.isArray(scoreData) ? scoreData : []
      setHasPlayers(dbScores.length > 0)
      let topWinner = null

      if (dbScores.length > 0) {
        const userIds = [...new Set(dbScores.map((s) => s.user_id).filter(Boolean))]

        const { data: profileRows, error: profileError } = await supabase
          .from('profiles')
          .select('auth_user_id, username')
          .in('auth_user_id', userIds)

        if (profileError) throw profileError

        const usernameMap = new Map()
        ;(profileRows || []).forEach((row) => {
          if (row.auth_user_id && row.username) {
            usernameMap.set(row.auth_user_id, String(row.username).trim())
          }
        })

        const mergedMap = new Map()

        dbScores.forEach((s, idx) => {
          const key = `${s.user_id}_${s.group_id}_${s.week_key}_${s.game_id || idx}`
          mergedMap.set(key, {
            user_id: s.user_id,
            score: Number(s.score || 0)
          })
        })

        const totals = new Map()
        for (const row of mergedMap.values()) {
          totals.set(row.user_id, (totals.get(row.user_id) || 0) + row.score)
        }

        const ranking = Array.from(totals.entries())
          .map(([uid, points]) => ({
            user_id: uid,
            username: usernameMap.get(uid) || '',
            points
          }))
          .filter((item) => item.points > 0)
          .sort((a, b) => b.points - a.points)

        topWinner = ranking[0] || null
      }

      const userIsFirst = Boolean(
        sundayNow && user?.id && topWinner && topWinner.user_id === user.id
      )

      setWinner(sundayNow ? topWinner : null)
      setIsCurrentUserWinner(userIsFirst)

      if (userIsFirst) {
        setFireworkBurst(true)
        setTimeout(() => setFireworkBurst(false), 2600)
      }

      if (user) {
        const { data: memberships } = await supabase
          .from('fan_group_members')
          .select('group_id')
          .eq('user_id', user.id)

        const { data: ownedGroups } = await supabase
          .from('fan_groups')
          .select('id, name')
          .eq('created_by', user.id)

        const groupIds = new Set([
          ...(memberships || []).map((item) => item.group_id),
          ...(ownedGroups || []).map((item) => item.id)
        ])

        const { data: allGroups } = await supabase
          .from('fan_groups')
          .select('id, name')

        setGroups((allGroups || []).filter((group) => groupIds.has(group.id)))
      } else {
        setGroups([])
      }
    } catch (error) {
      console.error('Weekly winner loading error:', error)
      setMessage(t.loadError)
    } finally {
      setLoading(false)
    }
  }
  useEffect(() => {
    loadWinnerAndGroups()
  }, [lang])

  function toggleGroupSelection(groupId) {
    setSelectedGroups((previous) =>
      previous.includes(groupId)
        ? previous.filter((id) => id !== groupId)
        : [...previous, groupId]
    )
  }

  function handleSelectFromSearch(groupId) {
    setSelectedGroups((previous) =>
      previous.includes(groupId) ? previous : [...previous, groupId]
    )
    setGroupQuery('')
  }

  function handleAddTypedGroups() {
    const parts = groupQuery
      .split(',')
      .map((s) => s.trim().toLowerCase())
      .filter(Boolean)

    if (parts.length === 0) return

    const matchedIds = groups
      .filter((g) => parts.some((p) => String(g.name || '').toLowerCase().includes(p)))
      .map((g) => g.id)

    if (matchedIds.length > 0) {
      setSelectedGroups((prev) => Array.from(new Set([...prev, ...matchedIds])))
      setGroupQuery('')
    }
  }

  async function shareWinner() {
    if (selectedGroups.length === 0 || !winner || !isSunday) return

    setSharing(true)
    setMessage('')
    setFireworkBurst(true)
    setTimeout(() => setFireworkBurst(false), 2600)

    const { data: authData } = await supabase.auth.getUser()
    const user = authData?.user

    if (!user) {
      setMessage(t.loginFirst)
      setSharing(false)
      return
    }

    const postText = `🏆 ${winner.username} — ${t.congrats} (${winner.points} ${t.pointsUnit}) 🎆`

    const messages = selectedGroups.map((groupId) => ({
      group_id: groupId,
      user_id: user.id,
      content: postText
    }))

    const { error } = await supabase
      .from('fan_group_messages')
      .insert(messages)

    if (error) {
      setMessage(t.shareError(error.message))
    } else {
      setMessage(t.shareSuccess(selectedGroups.length))
      setSelectedGroups([])
      setGroupQuery('')
    }

    setSharing(false)
  }

  const trimmedQuery = groupQuery.trim().toLowerCase()
  const matchingGroups = trimmedQuery
    ? groups.filter((g) => String(g.name || '').toLowerCase().includes(trimmedQuery))
    : []

  const selectedGroupObjects = groups.filter((g) => selectedGroups.includes(g.id))

  return (
    <div className="weekly-winner-page">
      <div className="winner-ambient-stage" aria-hidden="true">
        <span className="giant-anim giant-anim-1">🎇</span>
        <span className="giant-anim giant-anim-2">🎆</span>
        <span className="giant-anim giant-anim-3">✨</span>
        <span className="giant-anim giant-anim-4">🎉</span>
      </div>

      {(isCurrentUserWinner || fireworkBurst) && (
        <div
          className={`fireworks-overlay ${fireworkBurst ? 'fireworks-active' : ''}`}
          aria-hidden="true"
        >
          <span className="firework-spark spark-1">🎆</span>
          <span className="firework-spark spark-2">🎇</span>
          <span className="firework-spark spark-3">🎆</span>
          <span className="firework-spark spark-4">🎇</span>
          <span className="firework-spark spark-5">✨</span>
          <span className="firework-spark spark-6">🎉</span>
        </div>
      )}

      <button type="button" onClick={() => navigate(-1)}>
        {t.back}
      </button>

      <h1>
        <span className="trophy-inline" aria-hidden="true">🏆</span>
        {` ${t.titleText} `}
        <span className="trophy-inline" aria-hidden="true">🏆</span>
      </h1>

      {!isSunday && (
        <p className="winner-sunday-hero">{t.sundayNote}</p>
      )}

      {loading ? (
        <p>{t.loading}</p>
      ) : !isSunday ? (!hasPlayers ? (<div className="winner-not-winner-box"><p>{t.noPlayers}</p></div>) : null) : winner ? (
        <div className="winner-card">
          {winner.username && <h2>{winner.username}</h2>}
          <h3>{t.congrats}</h3>
          <p className="winner-share-heading">{t.shareWithGroups}</p>

          <div className="winner-group-search-box">
            <input
              type="text"
              className="winner-group-search-input"
              value={groupQuery}
              onChange={(e) => setGroupQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault()
                  handleAddTypedGroups()
                }
              }}
              placeholder={t.groupInputPlaceholder}
            />
            <button
              type="button"
              className="winner-group-add-btn"
              onClick={handleAddTypedGroups}
            >
              {t.addGroupBtn}
            </button>
          </div>

          {trimmedQuery.length > 0 && (
            <div className="winner-group-results">
              {matchingGroups.length > 0 ? (
                matchingGroups.map((group) => {
                  const isChecked = selectedGroups.includes(group.id)
                  return (
                    <button
                      type="button"
                      key={group.id}
                      className={`winner-group-suggestion ${isChecked ? 'is-selected' : ''}`}
                      onClick={() => handleSelectFromSearch(group.id)}
                    >
                      <span>{group.name}</span>
                      {isChecked && <span className="winner-check-mark">✓</span>}
                    </button>
                  )
                })
              ) : (
                <p className="winner-no-groups-msg">{t.noMatchingGroups}</p>
              )}
            </div>
          )}

          {selectedGroupObjects.length > 0 && (
            <div className="winner-selected-chips">
              {selectedGroupObjects.map((group) => (
                <button
                  type="button"
                  key={group.id}
                  className="winner-selected-chip"
                  onClick={() => toggleGroupSelection(group.id)}
                >
                  <span>{group.name}</span>
                  <span>×</span>
                </button>
              ))}
            </div>
          )}

          <p className="winner-selection-count">
            {t.selectedCount(selectedGroups.length)}
          </p>

          <button
            type="button"
            onClick={shareWinner}
            disabled={selectedGroups.length === 0 || sharing}
          >
            {sharing ? t.sharingBtn : t.shareBtn}
          </button>
        </div>
      ) : (
        <div className="winner-not-winner-box">
          <p>{t.notWinnerSunday}</p>
        </div>
      )}

      {message && <p className="winner-status-message">{message}</p>}
    </div>
  )
}









