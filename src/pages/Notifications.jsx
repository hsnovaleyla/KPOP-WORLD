import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabaseClient'
import './Notifications.css'

const i18n = {
  az: {
    back: '← Geri',
    communityLabel: 'K-POP WORLD İCMASI',
    title: 'Bildirişlər',
    subtitle: 'İcmandakı yeniliklərdən xəbərdar ol.',
    unreadLabel: 'Oxunmamış',
    yourNotifications: 'Bildirişlərin',
    refresh: '↻ Yenilə',
    markAllRead: 'Hamısını oxunmuş et',
    loading: 'Bildirişlər yüklənir...',
    noNotificationsTitle: 'Hələ bildiriş yoxdur',
    noNotificationsDesc: 'Yeni bildirişlər burada görünəcək.',
    markRead: 'Oxunmuş et',
    loginRequired: 'Bildirişlərinə baxmaq üçün zəhmət olmasa daxil ol.'
  },
  en: {
    back: '← Back',
    communityLabel: 'K-POP WORLD COMMUNITY',
    title: 'Notifications',
    subtitle: 'Stay updated with your fan community and activities.',
    unreadLabel: 'Unread',
    yourNotifications: 'Your Notifications',
    refresh: '↻ Refresh',
    markAllRead: 'Mark all as read',
    loading: 'Loading notifications...',
    noNotificationsTitle: 'No notifications yet',
    noNotificationsDesc: 'New notifications will appear here.',
    markRead: 'Mark as read',
    loginRequired: 'Please log in to view your notifications.'
  },
  ko: {
    back: '← 뒤로',
    communityLabel: 'K-POP WORLD 커뮤니티',
    title: '알림',
    subtitle: '커뮤니티의 새로운 소식을 확인하세요.',
    unreadLabel: '읽지 않음',
    yourNotifications: '내 알림',
    refresh: '↻ 새로고침',
    markAllRead: '모두 읽음으로 표시',
    loading: '알림을 불러오는 중...',
    noNotificationsTitle: '아직 알림이 없습니다',
    noNotificationsDesc: '새 알림이 여기에 표시됩니다.',
    markRead: '읽음으로 표시',
    loginRequired: '알림을 보려면 먼저 로그인해 주세요.'
  },
  es: {
    back: '← Atrás',
    communityLabel: 'COMUNIDAD K-POP WORLD',
    title: 'Notificaciones',
    subtitle: 'Mantente al día con las novedades de la comunidad.',
    unreadLabel: 'Sin leer',
    yourNotifications: 'Tus notificaciones',
    refresh: '↻ Actualizar',
    markAllRead: 'Marcar todo como leído',
    loading: 'Cargando notificaciones...',
    noNotificationsTitle: 'Aún no hay notificaciones',
    noNotificationsDesc: 'Las nuevas notificaciones aparecerán aquí.',
    markRead: 'Marcar como leído',
    loginRequired: 'Inicia sesión para ver tus notificaciones.'
  },
  ru: {
    back: '← Назад',
    communityLabel: 'СООБЩЕСТВО K-POP WORLD',
    title: 'Уведомления',
    subtitle: 'Будьте в курсе новостей сообщества.',
    unreadLabel: 'Непрочитанные',
    yourNotifications: 'Ваши уведомления',
    refresh: '↻ Обновить',
    markAllRead: 'Отметить все как прочитанные',
    loading: 'Загрузка уведомлений...',
    noNotificationsTitle: 'Пока нет уведомлений',
    noNotificationsDesc: 'Новые уведомления появятся здесь.',
    markRead: 'Прочитано',
    loginRequired: 'Войдите в аккаунт, чтобы просмотреть уведомления.'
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

function Notifications() {
  const navigate = useNavigate()
  const [lang, setLang] = useState(detectLanguage)
  const [notifications, setNotifications] = useState([])
  const [loading, setLoading] = useState(true)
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

  useEffect(() => {
    loadNotifications()
  }, [lang])

  async function loadNotifications() {
    setLoading(true)
    setError('')

    const { data: { user }, error: userError } =
      await supabase.auth.getUser()

    if (userError || !user) {
      setError(t.loginRequired)
      setLoading(false)
      return
    }

    const { data, error: fetchError } = await supabase
      .from('notifications')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })

    if (fetchError) {
      setError(fetchError.message)
    } else {
      setNotifications(data || [])
    }

    setLoading(false)
  }

  async function markAsRead(notificationId) {
    const { error } = await supabase
      .from('notifications')
      .update({ is_read: true })
      .eq('id', notificationId)

    if (error) {
      setError(error.message)
      return
    }

    setNotifications(previous =>
      previous.map(notification =>
        notification.id === notificationId
          ? { ...notification, is_read: true }
          : notification
      )
    )
  }

  function openPostNotification(notification) {
    const type = notification.notification_type

    if (type !== 'fan_post_like' && type !== 'fan_post_comment') return

    const postId = notification.metadata?.post_id

    if (!postId) {
      setError('Post ID not found')
      return
    }

    markAsRead(notification.id)

    navigate('/fan-posts', {
      state: {
        openPostId: postId,
        expandComments: type === 'fan_post_comment'
      }
    })
  }
  async function markAllAsRead() {
    const unreadIds = notifications
      .filter(notification => !notification.is_read)
      .map(notification => notification.id)

    if (unreadIds.length === 0) return

    const { error } = await supabase
      .from('notifications')
      .update({ is_read: true })
      .in('id', unreadIds)

    if (error) {
      setError(error.message)
      return
    }

    setNotifications(previous =>
      previous.map(notification => ({
        ...notification,
        is_read: true
      }))
    )
  }

  const unreadCount = notifications.filter(
    notification => !notification.is_read
  ).length

  function formatDate(date) {
    const localeMap = {
      az: 'az-AZ',
      en: 'en-US',
      ko: 'ko-KR',
      es: 'es-ES',
      ru: 'ru-RU'
    }
    return new Date(date).toLocaleString(localeMap[lang] || 'az-AZ')
  }

  function getLocalizedNotification(notification) {
    const meta = notification.metadata || {}
    const actor = meta.actor_name || 'Fan'
    const group = meta.group_name || 'Fan Group'
    const comment = notification.message || ''
    const winner = meta.winner_name || 'Fan'
    const points = Number(meta.winner_points || 0)

    const words = {
      az: {
        unknown: 'Bir fan',
        likeTitle: 'Yeni bəyənmə',
        like: `${actor} paylaşımını bəyəndi.`,
        commentTitle: 'Yeni şərh',
        comment: `${actor} paylaşımına şərh yazdı: ${comment}`,
        discussionTitle: 'Fan müzakirəsində yeni mesaj',
        discussion: `${actor} "${group}" qrupunda yeni mesaj göndərdi: ${comment}`,
        memberTitle: 'Yeni qrup üzvü',
        member: `${actor} "${group}" qrupuna qoşuldu.`,
        groupTitle: 'Yeni fan qrupu',
        group: `${actor} "${group}" adlı yeni fan qrupu yaratdı.`,
        winnerTitle: '🏆 Həftənin qalibi',
        winner: `${winner} həftənin qalibi oldu! Xal: ${points}.`
      },
      en: {
        unknown: 'A fan',
        likeTitle: 'New like',
        like: `${actor} liked your post.`,
        commentTitle: 'New comment',
        comment: `${actor} commented on your post: ${comment}`,
        discussionTitle: 'New discussion message',
        discussion: `${actor} sent a message in "${group}": ${comment}`,
        memberTitle: 'New group member',
        member: `${actor} joined "${group}".`,
        groupTitle: 'New fan group',
        group: `${actor} created a new fan group called "${group}".`,
        winnerTitle: '🏆 Weekly Winner',
        winner: `${winner} is this week's winner! Points: ${points}.`
      },
      ru: {
        unknown: 'Фанат',
        likeTitle: 'Новая отметка «Нравится»',
        like: `${actor} понравилась ваша публикация.`,
        commentTitle: 'Новый комментарий',
        comment: `${actor} прокомментировал(а) вашу публикацию: ${comment}`,
        discussionTitle: 'Новое сообщение в обсуждении',
        discussion: `${actor} отправил(а) сообщение в группе «${group}»: ${comment}`,
        memberTitle: 'Новый участник группы',
        member: `${actor} присоединился(ась) к группе «${group}».`,
        groupTitle: 'Новая фан-группа',
        group: `${actor} создал(а) новую фан-группу «${group}».`,
        winnerTitle: '🏆 Победитель недели',
        winner: `${winner} стал(а) победителем недели! Очки: ${points}.`
      },
      es: {
        unknown: 'Un fan',
        likeTitle: 'Nuevo me gusta',
        like: `A ${actor} le gustó tu publicación.`,
        commentTitle: 'Nuevo comentario',
        comment: `${actor} comentó tu publicación: ${comment}`,
        discussionTitle: 'Nuevo mensaje de discusión',
        discussion: `${actor} envió un mensaje en "${group}": ${comment}`,
        memberTitle: 'Nuevo miembro del grupo',
        member: `${actor} se unió al grupo "${group}".`,
        groupTitle: 'Nuevo grupo de fans',
        group: `${actor} creó un nuevo grupo de fans llamado "${group}".`,
        winnerTitle: '🏆 Ganador de la semana',
        winner: `¡${winner} es el ganador de esta semana! Puntos: ${points}.`
      },
      ko: {
        unknown: '팬',
        likeTitle: '새 좋아요',
        like: `${actor}님이 회원님의 게시물을 좋아합니다.`,
        commentTitle: '새 댓글',
        comment: `${actor}님이 게시물에 댓글을 남겼습니다: ${comment}`,
        discussionTitle: '새 토론 메시지',
        discussion: `${actor}님이 "${group}" 그룹에 메시지를 보냈습니다: ${comment}`,
        memberTitle: '새 그룹 회원',
        member: `${actor}님이 "${group}" 그룹에 가입했습니다.`,
        groupTitle: '새 팬 그룹',
        group: `${actor}님이 "${group}" 팬 그룹을 만들었습니다.`,
        winnerTitle: '🏆 주간 우승자',
        winner: `${winner}님이 이번 주 우승자입니다! 점수: ${points}.`
      }
    }

    const t = words[lang] || words.az

    if (notification.notification_type === 'fan_post_like') {
      return { title: t.likeTitle, message: t.like.replace(actor, meta.actor_name || t.unknown) }
    }

    if (notification.notification_type === 'fan_post_comment') {
      return { title: t.commentTitle, message: t.comment.replace(actor, meta.actor_name || t.unknown) }
    }

    if (notification.notification_type === 'fan_discussion') {
      return { title: t.discussionTitle, message: t.discussion.replace(actor, meta.actor_name || t.unknown) }
    }

    if (
      notification.notification_type === 'fan_group' &&
      notification.title === 'fan_group_member'
    ) {
      return { title: t.memberTitle, message: t.member.replace(actor, meta.actor_name || t.unknown) }
    }

    if (
      notification.notification_type === 'fan_group' &&
      notification.title === 'fan_group_created'
    ) {
      return { title: t.groupTitle, message: t.group.replace(actor, meta.actor_name || t.unknown) }
    }

    if (notification.notification_type === 'weekly_winner') {
      return { title: t.winnerTitle, message: t.winner }
    }

    return {
      title: notification.title,
      message: notification.message || ''
    }
  }
  return (
    <main className="notifications-page">
      <button
        type="button"
        className="side-bell-ring side-bell-left"
        aria-hidden="true"
        tabIndex={-1}
      >
        🔔
      </button>

      <button
        type="button"
        className="side-bell-ring side-bell-right"
        aria-hidden="true"
        tabIndex={-1}
      >
        🔔
      </button>

      <div className="notifications-container">
        <button
          type="button"
          className="notifications-back-button"
          onClick={() => navigate(-1)}
        >
          {t.back}
        </button>

        <header className="notifications-header">
          <div>
            <span className="notifications-label">
              {t.communityLabel}
            </span>

            <h1>{t.title}</h1>

            <p>
              {t.subtitle}
            </p>
          </div>

          <div className="notifications-count">
            <span>🔔</span>
            <strong>{unreadCount}</strong>
            <small>{t.unreadLabel}</small>
          </div>
        </header>

        <div className="notifications-toolbar">
          <h2>{t.yourNotifications}</h2>

          <div className="notifications-actions">
            <button type="button" onClick={loadNotifications}>
              {t.refresh}
            </button>

            <button
              type="button"
              onClick={markAllAsRead}
              disabled={unreadCount === 0}
            >
              {t.markAllRead}
            </button>
          </div>
        </div>

        {error && (
          <div className="notifications-error">
            {error}
          </div>
        )}

        {loading ? (
          <div className="notifications-empty">
            {t.loading}
          </div>
        ) : notifications.length === 0 ? (
          <div className="notifications-empty">
            <span>🔔</span>
            <h3>{t.noNotificationsTitle}</h3>
            <p>
              {t.noNotificationsDesc}
            </p>
          </div>
        ) : (
          <div className="notifications-list">
            {notifications.map(notification => (
              <article
                className={`notification-card ${
                  notification.is_read ? 'read' : 'unread'
                }`}
                key={notification.id}
                onClick={() => openPostNotification(notification)}
                style={{ cursor: 'pointer' }}
              >
                <div className="notification-icon">
                  {notification.notification_type === 'weekly_winner'
                    ? '🏆'
                    : notification.notification_type === 'fan_group'
                    ? '👥'
                    : notification.notification_type === 'fan_discussion'
                    ? '💬'
                    : notification.notification_type?.startsWith('fan_post')
                    ? '📝'
                    : '🔔'}
                </div>

                <div className="notification-content">
                  <h3>{getLocalizedNotification(notification).title}</h3>
                  <p>{getLocalizedNotification(notification).message}</p>
                  <small>{formatDate(notification.created_at)}</small>
                </div>

                {!notification.is_read && (
                  <button
                    type="button"
                    className="notification-read-button"
                    onClick={(event) => { event.stopPropagation(); markAsRead(notification.id) }}
                  >
                    {t.markRead}
                  </button>
                )}

                {!notification.is_read && (
                  <span className="notification-unread-dot" />
                )}
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}

export default Notifications


