
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabaseClient'
import './Notifications.css'

const translations = {
  az: {
    back: 'Geri',
    title: 'Bildirişlər',
    subtitle: 'Fan icmandakı yeniliklərdən xəbərdar ol.',
    unread: 'Oxunmamış',
    yourNotifications: 'Bildirişlərin',
    refresh: 'Yenilə',
    markAll: 'Hamısını oxunmuş et',
    markRead: 'Oxunmuş et',
    loading: 'Bildirişlər yüklənir...',
    emptyTitle: 'Hələ bildiriş yoxdur',
    emptyText: 'Yeni bildirişlər burada görünəcək.',
    login: 'Bildirişləri görmək üçün hesabına daxil ol.',
    noMessage: 'Yeni bildiriş var.',
    types: {
      new_fan_group: 'Yeni Fan Groups',
      fan_discussion: 'Fan Discussions mesajları',
      weekly_winner: 'Həftənin qalibi',
      new_community_post: 'Yeni Community Posts',
      artist_post: 'Weverse artist paylaşımları',
      artist_live: 'Weverse canlı yayımları',
      artist_comeback: 'Weverse comeback xəbərləri',
      post_like: 'Paylaşımlarına gələn bəyənmələr',
      post_comment: 'Paylaşımlarına gələn şərhlər',
      instagram_notification: 'Instagram bildirişləri',
      tiktok_notification: 'TikTok bildirişləri',
      spotify_notification: 'Spotify bildirişləri'
    }
  },

  en: {
    back: 'Back',
    title: 'Notifications',
    subtitle: 'Stay updated with your fan community.',
    unread: 'Unread',
    yourNotifications: 'Your Notifications',
    refresh: 'Refresh',
    markAll: 'Mark all as read',
    markRead: 'Mark as read',
    loading: 'Loading notifications...',
    emptyTitle: 'No notifications yet',
    emptyText: 'New notifications will appear here.',
    login: 'Please log in to view your notifications.',
    noMessage: 'You have a new notification.',
    types: {
      new_fan_group: 'New Fan Groups',
      fan_discussion: 'Fan Discussions Messages',
      weekly_winner: 'Weekly Winner',
      new_community_post: 'New Community Posts',
      artist_post: 'Weverse Artist Posts',
      artist_live: 'Weverse LIVE',
      artist_comeback: 'Weverse Comeback News',
      post_like: 'Likes on Your Posts',
      post_comment: 'Comments on Your Posts',
      instagram_notification: 'Instagram Notifications',
      tiktok_notification: 'TikTok Notifications',
      spotify_notification: 'Spotify Notifications'
    }
  },

  ru: {
    back: 'Назад',
    title: 'Уведомления',
    subtitle: 'Будьте в курсе событий фан-сообщества.',
    unread: 'Непрочитанные',
    yourNotifications: 'Ваши уведомления',
    refresh: 'Обновить',
    markAll: 'Отметить все как прочитанные',
    markRead: 'Отметить как прочитанное',
    loading: 'Загрузка уведомлений...',
    emptyTitle: 'Пока нет уведомлений',
    emptyText: 'Новые уведомления появятся здесь.',
    login: 'Войдите в аккаунт, чтобы посмотреть уведомления.',
    noMessage: 'У вас новое уведомление.',
    types: {
      new_fan_group: 'Новые Fan Groups',
      fan_discussion: 'Сообщения Fan Discussions',
      weekly_winner: 'Победитель недели',
      new_community_post: 'Новые публикации сообщества',
      artist_post: 'Публикации артистов в Weverse',
      artist_live: 'Прямые эфиры Weverse',
      artist_comeback: 'Новости о камбэках в Weverse',
      post_like: 'Отметки «Нравится» ваших публикаций',
      post_comment: 'Комментарии к вашим публикациям',
      instagram_notification: 'Уведомления Instagram',
      tiktok_notification: 'Уведомления TikTok',
      spotify_notification: 'Уведомления Spotify'
    }
  },

  es: {
    back: 'Volver',
    title: 'Notificaciones',
    subtitle: 'Mantente al día con tu comunidad de fans.',
    unread: 'Sin leer',
    yourNotifications: 'Tus notificaciones',
    refresh: 'Actualizar',
    markAll: 'Marcar todo como leído',
    markRead: 'Marcar como leído',
    loading: 'Cargando notificaciones...',
    emptyTitle: 'Todavía no hay notificaciones',
    emptyText: 'Las nuevas notificaciones aparecerán aquí.',
    login: 'Inicia sesión para ver tus notificaciones.',
    noMessage: 'Tienes una nueva notificación.',
    types: {
      new_fan_group: 'Nuevos Fan Groups',
      fan_discussion: 'Mensajes de Fan Discussions',
      weekly_winner: 'Ganador de la semana',
      new_community_post: 'Nuevas publicaciones de la comunidad',
      artist_post: 'Publicaciones de artistas en Weverse',
      artist_live: 'Directos de Weverse',
      artist_comeback: 'Noticias de comeback en Weverse',
      post_like: 'Me gusta en tus publicaciones',
      post_comment: 'Comentarios en tus publicaciones',
      instagram_notification: 'Notificaciones de Instagram',
      tiktok_notification: 'Notificaciones de TikTok',
      spotify_notification: 'Notificaciones de Spotify'
    }
  },

  ko: {
    back: '뒤로',
    title: '알림',
    subtitle: '팬 커뮤니티의 새로운 소식을 확인하세요.',
    unread: '읽지 않음',
    yourNotifications: '내 알림',
    refresh: '새로고침',
    markAll: '모두 읽음으로 표시',
    markRead: '읽음으로 표시',
    loading: '알림을 불러오는 중...',
    emptyTitle: '아직 알림이 없습니다',
    emptyText: '새로운 알림이 여기에 표시됩니다.',
    login: '알림을 확인하려면 로그인하세요.',
    noMessage: '새로운 알림이 있습니다.',
    types: {
      new_fan_group: '새로운 Fan Groups',
      fan_discussion: 'Fan Discussions 메시지',
      weekly_winner: '이번 주 우승자',
      new_community_post: '새로운 커뮤니티 게시물',
      artist_post: 'Weverse 아티스트 게시물',
      artist_live: 'Weverse 라이브',
      artist_comeback: 'Weverse 컴백 소식',
      post_like: '내 게시물 좋아요',
      post_comment: '내 게시물 댓글',
      instagram_notification: 'Instagram 알림',
      tiktok_notification: 'TikTok 알림',
      spotify_notification: 'Spotify 알림'
    }
  }
}

const notificationTypes = {
  new_fan_group: {
    icon: '👥',
    aliases: [
      'new_fan_group',
      'fan_group_created',
      'fan_group'
    ]
  },

  fan_discussion: {
    icon: '💬',
    aliases: [
      'fan_discussion',
      'fan_discussion_message',
      'group_message'
    ]
  },

  weekly_winner: {
    icon: '🏆',
    aliases: ['weekly_winner']
  },

  new_community_post: {
    icon: '📝',
    aliases: [
      'new_community_post',
      'community_post',
      'new_post',
      'fan_post'
    ]
  },

  artist_post: {
    icon: '📸',
    aliases: [
      'artist_post',
      'weverse_artist_post',
      'weverse_post'
    ]
  },

  artist_live: {
    icon: '🔴',
    aliases: [
      'artist_live',
      'weverse_live',
      'weverse_artist_live'
    ]
  },

  artist_comeback: {
    icon: '🎉',
    aliases: [
      'artist_comeback',
      'weverse_comeback',
      'comeback'
    ]
  },

  post_like: {
    icon: '❤️',
    aliases: [
      'post_like',
      'fan_post_like',
      'like'
    ]
  },

  post_comment: {
    icon: '💬',
    aliases: [
      'post_comment',
      'fan_post_comment',
      'comment'
    ]
  },

  instagram_notification: {
    icon: '📷',
    aliases: [
      'instagram_notification',
      'instagram_update',
      'instagram_post',
      'instagram'
    ]
  },

  tiktok_notification: {
    icon: '🎵',
    aliases: [
      'tiktok_notification',
      'tiktok_update',
      'tiktok_post',
      'tiktok'
    ]
  },

  spotify_notification: {
    icon: '🎧',
    aliases: [
      'spotify_notification',
      'spotify_update',
      'spotify_release',
      'spotify'
    ]
  }
}

function getNotificationType(type) {
  return Object.entries(notificationTypes).find(([, config]) =>
    config.aliases.includes(type)
  )?.[0]
}

function Notifications() {
  const navigate = useNavigate()

  const [notifications, setNotifications] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [language, setLanguage] = useState(() => {
    const savedLanguage =
      localStorage.getItem('kpop-world-language') || 'en'

    return translations[savedLanguage] ? savedLanguage : 'en'
  })

  const t = translations[language] || translations.en

  useEffect(() => {
    loadNotifications()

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

  async function loadNotifications() {
    setLoading(true)
    setError('')

    const {
      data: { user },
      error: userError
    } = await supabase.auth.getUser()

    if (userError || !user) {
      setError(t.login)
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
      const allowedNotifications = (data || []).filter(
        notification =>
          getNotificationType(notification.notification_type)
      )

      setNotifications(allowedNotifications)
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
    const locales = {
      az: 'az-AZ',
      en: 'en-US',
      ru: 'ru-RU',
      es: 'es-ES',
      ko: 'ko-KR'
    }

    return new Date(date).toLocaleString(
      locales[language] || 'en-US'
    )
  }

  return (
    <main className="notifications-page">
      <div className="notifications-container">

        <button
          className="notifications-back-button"
          onClick={() => navigate(-1)}
        >
          ← {t.back}
        </button>

        <header className="notifications-header">
          <div>
            <span className="notifications-label">
              K-POP WORLD COMMUNITY
            </span>

            <h1>{t.title}</h1>
            <p>{t.subtitle}</p>
          </div>

          <div className="notifications-count">
            <span>🔔</span>
            <strong>{unreadCount}</strong>
            <small>{t.unread}</small>
          </div>
        </header>

        <div className="notifications-toolbar">
          <h2>{t.yourNotifications}</h2>

          <div className="notifications-actions">
            <button onClick={loadNotifications}>
              ↻ {t.refresh}
            </button>

            <button
              onClick={markAllAsRead}
              disabled={unreadCount === 0}
            >
              {t.markAll}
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
            <h3>{t.emptyTitle}</h3>
            <p>{t.emptyText}</p>
          </div>
        ) : (
          <div className="notifications-list">
            {notifications.map(notification => {
              const type = getNotificationType(
                notification.notification_type
              )

              const config = notificationTypes[type]

              return (
                <article
                  className={`notification-card ${
                    notification.is_read ? 'read' : 'unread'
                  }`}
                  key={notification.id}
                >
                  <div className="notification-icon">
                    {config.icon}
                  </div>

                  <div className="notification-content">
                    <h3>
                      {notification.title || t.types[type]}
                    </h3>

                    <p>
                      {notification.message || t.noMessage}
                    </p>

                    <small>
                      {formatDate(notification.created_at)}
                    </small>
                  </div>

                  {!notification.is_read && (
                    <button
                      className="notification-read-button"
                      onClick={() => markAsRead(notification.id)}
                    >
                      {t.markRead}
                    </button>
                  )}

                  {!notification.is_read && (
                    <span className="notification-unread-dot" />
                  )}
                </article>
              )
            })}
          </div>
        )}

      </div>
    </main>
  )
}

export default Notifications
