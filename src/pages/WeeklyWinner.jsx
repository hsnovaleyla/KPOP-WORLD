
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabaseClient'
import './WeeklyWinner.css'

const translations = {
  az: {
    back: '← Geri',
    title: 'Həftənin qalibləri',
    loading: 'Nəticələr yüklənir...',
    congratulations: 'Təbrik edirik!',
    winner: 'Həftənin qalibi',
    points: 'xal',
    shareTitle: 'Fan Discussions ilə paylaş',
    chooseGroups: 'Fan qruplarını seç',
    selected: 'qrup seçilib',
    share: 'Paylaş',
    sharing: 'Paylaşılır...',
    noWinner: 'Bu həftə hələ qalib yoxdur.',
    noGroups: 'Siz heç bir fan qrupunun üzvü deyilsiniz. Nəticə paylaşmaq üçün əvvəlcə qrupa qoşulun.',
    noSelection: 'Paylaşmaq üçün ən azı bir qrup seçin.',
    login: 'Paylaşmaq üçün əvvəlcə hesabınıza daxil olun.',
    notEligible: 'Bu həftə qalib nəticəsi olmadığı üçün paylaşma mümkün deyil.',
    notMember: 'Siz seçdiyiniz fan qrupunun üzvü deyilsiniz.',
    success: 'Qalibin nəticəsi seçilmiş qruplarda uğurla paylaşıldı!',
    error: 'Qalibin nəticəsini paylaşmaq mümkün olmadı.',
    loadError: 'Qalibin nəticəsini yükləmək mümkün olmadı.',
    noGroupOptions: 'Əlçatan fan qrupu yoxdur.',
    winnerPost: '🏆 Həftənin qalibi: ',
    winnerCongratulations: '! Təbrik edirik! 🎉',
    tiedWinners: 'Həftənin qalibləri'
  },
  en: {
    back: '← Back',
    title: 'Weekly Winners',
    loading: 'Loading results...',
    congratulations: 'Congratulations!',
    winner: 'Weekly Winner',
    points: 'points',
    shareTitle: 'Share with Fan Discussions',
    chooseGroups: 'Choose fan groups',
    selected: 'group(s) selected',
    share: 'Share',
    sharing: 'Sharing...',
    noWinner: 'There is no winner this week yet.',
    noGroups: 'You are not a member of any fan group. Join a group before sharing results.',
    noSelection: 'Select at least one group to share.',
    login: 'Please log in before sharing.',
    notEligible: 'Sharing is unavailable because there is no eligible winner this week.',
    notMember: 'You are not a member of the selected fan group.',
    success: 'The winner result was successfully shared in the selected groups!',
    error: 'Could not share the winner result.',
    loadError: 'Could not load the winner result.',
    noGroupOptions: 'No accessible fan groups.',
    winnerPost: '🏆 Weekly Winner: ',
    winnerCongratulations: '! Congratulations! 🎉',
    tiedWinners: 'Weekly Winners'
  },
  ru: {
    back: '← Назад',
    title: 'Победители недели',
    loading: 'Загрузка результатов...',
    congratulations: 'Поздравляем!',
    winner: 'Победитель недели',
    points: 'баллов',
    shareTitle: 'Поделиться в Fan Discussions',
    chooseGroups: 'Выберите фан-группы',
    selected: 'групп выбрано',
    share: 'Поделиться',
    sharing: 'Публикация...',
    noWinner: 'На этой неделе победителя пока нет.',
    noGroups: 'Вы не состоите ни в одной фан-группе. Вступите в группу, чтобы делиться результатами.',
    noSelection: 'Выберите хотя бы одну группу для публикации.',
    login: 'Сначала войдите в свой аккаунт.',
    notEligible: 'Публикация недоступна, так как на этой неделе нет подходящего победителя.',
    notMember: 'Вы не состоите в выбранной фан-группе.',
    success: 'Результат победителя успешно опубликован в выбранных группах!',
    error: 'Не удалось опубликовать результат победителя.',
    loadError: 'Не удалось загрузить результат победителя.',
    noGroupOptions: 'Нет доступных фан-групп.',
    winnerPost: '🏆 Победитель недели: ',
    winnerCongratulations: '! Поздравляем! 🎉',
    tiedWinners: 'Победители недели'
  },
  es: {
    back: '← Volver',
    title: 'Ganadores de la semana',
    loading: 'Cargando resultados...',
    congratulations: '¡Felicidades!',
    winner: 'Ganador de la semana',
    points: 'puntos',
    shareTitle: 'Compartir en Fan Discussions',
    chooseGroups: 'Elegir grupos de fans',
    selected: 'grupo(s) seleccionado(s)',
    share: 'Compartir',
    sharing: 'Compartiendo...',
    noWinner: 'Todavía no hay ganador esta semana.',
    noGroups: 'No eres miembro de ningún grupo de fans. Únete a un grupo antes de compartir resultados.',
    noSelection: 'Selecciona al menos un grupo para compartir.',
    login: 'Inicia sesión antes de compartir.',
    notEligible: 'No se puede compartir porque no hay un ganador válido esta semana.',
    notMember: 'No eres miembro del grupo de fans seleccionado.',
    success: '¡El resultado del ganador se compartió correctamente en los grupos seleccionados!',
    error: 'No se pudo compartir el resultado del ganador.',
    loadError: 'No se pudo cargar el resultado del ganador.',
    noGroupOptions: 'No hay grupos de fans disponibles.',
    winnerPost: '🏆 Ganador de la semana: ',
    winnerCongratulations: '! ¡Felicidades! 🎉',
    tiedWinners: 'Ganadores de la semana'
  },
  ko: {
    back: '← 뒤로',
    title: '주간 우승자',
    loading: '결과를 불러오는 중...',
    congratulations: '축하합니다!',
    winner: '이번 주 우승자',
    points: '포인트',
    shareTitle: 'Fan Discussions에 공유하기',
    chooseGroups: '팬 그룹 선택',
    selected: '개 그룹 선택됨',
    share: '공유하기',
    sharing: '공유 중...',
    noWinner: '이번 주에는 아직 우승자가 없습니다.',
    noGroups: '가입한 팬 그룹이 없습니다. 결과를 공유하려면 먼저 그룹에 가입하세요.',
    noSelection: '공유할 그룹을 하나 이상 선택하세요.',
    login: '공유하려면 먼저 로그인하세요.',
    notEligible: '이번 주에 적격한 우승자가 없어 공유할 수 없습니다.',
    notMember: '선택한 팬 그룹의 회원이 아닙니다.',
    success: '선택한 그룹에 우승자 결과가 성공적으로 공유되었습니다!',
    error: '우승자 결과를 공유할 수 없습니다.',
    loadError: '우승자 결과를 불러올 수 없습니다.',
    noGroupOptions: '이용할 수 있는 팬 그룹이 없습니다.',
    winnerPost: '🏆 이번 주 우승자: ',
    winnerCongratulations: '! 축하합니다! 🎉',
    tiedWinners: '이번 주 공동 우승자'
  }
}

// Same Monday-based week key used by Games.jsx.
function getCurrentWeekKey() {
  const today = new Date()
  const monday = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate()
  )

  const day = monday.getDay()
  const difference = day === 0 ? -6 : 1 - day

  monday.setDate(monday.getDate() + difference)

  const year = monday.getFullYear()
  const month = String(monday.getMonth() + 1).padStart(2, '0')
  const date = String(monday.getDate()).padStart(2, '0')

  return `${year}-${month}-${date}`
}

export default function WeeklyWinner() {
  const navigate = useNavigate()

  const [winners, setWinners] = useState([])
  const [groups, setGroups] = useState([])
  const [selectedGroups, setSelectedGroups] = useState([])
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [loading, setLoading] = useState(true)
  const [sharing, setSharing] = useState(false)
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState('')
  const [language, setLanguage] = useState(() => {
    const savedLanguage = localStorage.getItem('kpop-world-language')
    return translations[savedLanguage] ? savedLanguage : 'en'
  })

  const t = translations[language] || translations.en

  useEffect(() => {
    loadWinnerAndGroups()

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

  async function loadWinnerAndGroups() {
    setLoading(true)
    setMessage('')
    setMessageType('')

    const weekKey = getCurrentWeekKey()

    // Load only scores from the current week.
    const { data: profiles, error: profileError } = await supabase
      .from('member_profiles')
      .select('user_id, display_name')

    const { data: scores, error: scoreError } = await supabase
      .from('game_scores')
      .select('user_id, score, week_key')
      .eq('week_key', weekKey)

    if (profileError || scoreError) {
      setMessage(t.loadError)
      setMessageType('error')
      setLoading(false)
      return
    }

    // Calculate current-week totals only.
    const totals = {}

    ;(scores || []).forEach((item) => {
      totals[item.user_id] =
        (totals[item.user_id] || 0) + Number(item.score || 0)
    })

    const ranking = (profiles || [])
      .filter((profile) => totals[profile.user_id] !== undefined)
      .map((profile) => ({
        ...profile,
        points: totals[profile.user_id] || 0,
        hasPlayed: true
      }))
      .sort((a, b) => b.points - a.points)

    if (ranking.length > 0) {
      const highestScore = ranking[0].points

      // Include everyone tied for first place.
      const weeklyWinners = ranking.filter(
        (member) => member.points === highestScore
      )

      // A winner must have played and must qualify for Big Fan.
      // First-place winners automatically meet the top-three threshold.
      setWinners(
        weeklyWinners.filter((member) => member.hasPlayed)
      )
    } else {
      setWinners([])
    }

    // Load the logged-in user's actual group memberships.
    const { data: authData } = await supabase.auth.getUser()
    const user = authData?.user

    if (user) {
      const { data: memberships, error: membershipError } = await supabase
        .from('fan_group_members')
        .select('group_id')
        .eq('user_id', user.id)

      const { data: ownedGroups, error: ownedGroupsError } = await supabase
        .from('fan_groups')
        .select('id')
        .eq('owner_id', user.id)

      if (membershipError || ownedGroupsError) {
        setGroups([])
      } else {
        const groupIds = [
          ...new Set([
            ...(memberships || []).map((item) => item.group_id),
            ...(ownedGroups || []).map((item) => item.id)
          ])
        ]

        if (groupIds.length > 0) {
          const { data: accessibleGroups } = await supabase
            .from('fan_groups')
            .select('id, name')
            .in('id', groupIds)

          setGroups(accessibleGroups || [])
        } else {
          setGroups([])
        }
      }
    } else {
      setGroups([])
    }

    setLoading(false)
  }

  function toggleGroup(groupId) {
    setSelectedGroups((previous) =>
      previous.includes(groupId)
        ? previous.filter((id) => id !== groupId)
        : [...previous, groupId]
    )
  }

  async function shareWinner() {
    setMessage('')
    setMessageType('')

    if (winners.length === 0) {
      setMessage(t.notEligible)
      setMessageType('error')
      return
    }

    const { data: authData } = await supabase.auth.getUser()
    const user = authData?.user

    if (!user) {
      setMessage(t.login)
      setMessageType('error')
      return
    }

    if (groups.length === 0) {
      setMessage(t.noGroups)
      setMessageType('error')
      return
    }

    if (selectedGroups.length === 0) {
      setMessage(t.noSelection)
      setMessageType('error')
      return
    }

    // Verify selected groups against the user's actual memberships again.
    const accessibleGroupIds = new Set(
      groups.map((group) => group.id)
    )

    const validSelectedGroups = selectedGroups.filter(
      (groupId) => accessibleGroupIds.has(groupId)
    )

    if (validSelectedGroups.length !== selectedGroups.length) {
      setMessage(t.notMember)
      setMessageType('error')
      return
    }

    setSharing(true)

    const winnerNames = winners
      .map((winner) => winner.display_name || 'Community member')
      .join(', ')

    const winnerPoints = winners[0].points

    const postText =
      `${t.winnerPost}${winnerNames}${t.winnerCongratulations} ⭐ ${winnerPoints} ${t.points}`

    const messages = validSelectedGroups.map((groupId) => ({
      group_id: groupId,
      user_id: user.id,
      content: postText
    }))

    const { error } = await supabase
      .from('fan_group_messages')
      .insert(messages)

    if (error) {
      setMessage(`${t.error} ${error.message}`)
      setMessageType('error')
    } else {
      setMessage(t.success)
      setMessageType('success')
      setSelectedGroups([])
      setDropdownOpen(false)
    }

    setSharing(false)
  }

  const selectedGroupNames = groups
    .filter((group) => selectedGroups.includes(group.id))
    .map((group) => group.name)

  const shareDisabled =
    loading ||
    sharing ||
    winners.length === 0 ||
    groups.length === 0 ||
    selectedGroups.length === 0

  return (
    <div className="weekly-winner-page">
      <button
        type="button"
        onClick={() => navigate(-1)}
      >
        {t.back}
      </button>

      <h1>🏆 {t.title}</h1>

      {loading ? (
        <p>{t.loading}</p>
      ) : winners.length > 0 ? (
        <div className="winner-card">
          <h2>
            {winners.length > 1 ? t.tiedWinners : t.winner}
          </h2>

          {winners.map((winner) => (
            <div key={winner.user_id} className="weekly-winner-person">
              <h2>{winner.display_name || 'Community member'}</h2>
              <p>⭐ {winner.points} {t.points}</p>
            </div>
          ))}

          <h3>{t.congratulations}</h3>
          <p>{t.shareTitle}</p>

          {groups.length === 0 && (
            <p className="winner-share-warning">
              {t.noGroups}
            </p>
          )}

          <div className="winner-group-dropdown">
            <button
              type="button"
              className="winner-group-trigger"
              onClick={() => setDropdownOpen(!dropdownOpen)}
              aria-expanded={dropdownOpen}
              disabled={groups.length === 0}
            >
              <span>
                {selectedGroupNames.length > 0
                  ? selectedGroupNames.join(', ')
                  : t.chooseGroups}
              </span>

              <span className="winner-dropdown-arrow">
                {dropdownOpen ? '▲' : '▼'}
              </span>
            </button>

            {dropdownOpen && (
              <div className="winner-group-menu">
                {groups.length > 0 ? (
                  groups.map((group) => (
                    <label
                      key={group.id}
                      className="winner-group-option"
                    >
                      <input
                        type="checkbox"
                        checked={selectedGroups.includes(group.id)}
                        onChange={() => toggleGroup(group.id)}
                      />

                      <span>{group.name}</span>
                    </label>
                  ))
                ) : (
                  <p>{t.noGroupOptions}</p>
                )}
              </div>
            )}
          </div>

          <p className="winner-selection-count">
            {selectedGroups.length} {t.selected}
          </p>

          <button
            type="button"
            onClick={shareWinner}
            disabled={shareDisabled}
          >
            {sharing ? t.sharing : t.share}
          </button>

          {groups.length > 0 && selectedGroups.length === 0 && (
            <p className="winner-share-warning">
              {t.noSelection}
            </p>
          )}
        </div>
      ) : (
        <p>{t.noWinner}</p>
      )}

      {message && (
        <p className={`winner-share-message ${messageType}`}>
          {message}
        </p>
      )}
    </div>
  )
}
