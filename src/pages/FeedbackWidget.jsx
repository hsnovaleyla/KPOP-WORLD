import { useState, useEffect, useRef } from 'react'
import { supabase } from '../supabaseClient'
import './FeedbackWidget.css'

const FEEDBACK_TEXTS = {
  az: {
    button: 'Rəy bildir',
    brand: 'K-pop world',
    author: 'Bu vebsayt azərbaycanlı Həsənova Leyla tərəfindən yaradılıb.',
    title: 'Rəyini bizimlə paylaş, fikirlərini eşitmək bizim üçün xoşdur.',
    rating: 'Təcrübəmizi necə qiymətləndirərdin?',
    comments: 'Şərhlərin',
    placeholder: 'KPOP WORLD haqqında fikirlərini yaz...',
    closeFeedback: 'Rəy bölməsini bağla',
    submit: 'Rəyini göndər',
    submitting: 'Göndərilir...',
    loginFeedback: 'Rəy göndərməzdən əvvəl hesabına daxil ol.',
    selectRating: 'Zəhmət olmasa qiymətləndirməni edin və sonra təsdiq edin.',
    writeFeedback: 'Zəhmət olmasa, rəyini yaz.',
    emailError: 'Rəyin yadda saxlanıldı, lakin e-poçt bildirişi göndərilə bilmədi.',
    success: 'Təşəkkürlər, rəyin uğurla göndərildi',
    error: 'Rəyini göndərmək mümkün olmadı. Yenidən cəhd et.',
    privacy: 'Hesab e-poçtu yalnız mesajına cavab vermək üçün istifadə olunacaq.',
    star: 'ulduz',
    stars: 'ulduz'
  },
  en: {
    button: 'Feedback',
    brand: 'K-pop world',
    author: 'This website was created by Leyla Hasanova from Azerbaijan.',
    title: 'Share your feedback with us, we are happy to hear your thoughts.',
    rating: 'How would you rate your experience?',
    comments: 'Your comments',
    placeholder: 'Tell us what you think about KPOP WORLD...',
    closeFeedback: 'Close feedback',
    submit: 'Share your feedback',
    submitting: 'Submitting...',
    loginFeedback: 'Please log in before submitting feedback.',
    selectRating: 'Please select a rating and then confirm.',
    writeFeedback: 'Please write your feedback.',
    emailError: 'Feedback saved, but email notification could not be sent.',
    success: 'Thank you, your feedback was submitted successfully',
    error: 'Your feedback could not be submitted. Please try again.',
    privacy: 'Account email will only be used to reply to your message.',
    star: 'star',
    stars: 'stars'
  },
  ko: {
    button: '의견 보내기',
    brand: 'K-pop world',
    author: '이 웹사이트는 아제르바이잔 출신의 Leyla Hasanova가 제작했습니다.',
    title: '의견을 공유해 주세요, 여러분의 생각을 듣게 되어 기쁩니다.',
    rating: '이용 경험을 어떻게 평가하시나요?',
    comments: '의견',
    placeholder: 'KPOP WORLD에 대한 생각을 들려주세요...',
    closeFeedback: '의견 창 닫기',
    submit: '의견 공유하기',
    submitting: '전송 중...',
    loginFeedback: '의견을 보내려면 먼저 로그인해 주세요.',
    selectRating: '평점을 선택한 후 확인해 주세요.',
    writeFeedback: '의견을 작성해 주세요.',
    emailError: '의견은 저장되었지만 이메일 알림을 보내지 못했습니다.',
    success: '감사합니다, 의견이 성공적으로 전송되었습니다',
    error: '의견을 전송하지 못했습니다. 다시 시도해 주세요.',
    privacy: '계정 이메일은 메시지에 답변하기 위한 용도로만 사용됩니다.',
    star: '별',
    stars: '별'
  },
  es: {
    button: 'Enviar opinión',
    brand: 'K-pop world',
    author: 'Este sitio web fue creado por Leyla Hasanova, de Azerbaiyán.',
    title: 'Comparte tu opinión con nosotros, nos alegra escuchar tus ideas.',
    rating: '¿Cómo calificarías tu experiencia?',
    comments: 'Tus comentarios',
    placeholder: 'Cuéntanos qué piensas sobre KPOP WORLD...',
    closeFeedback: 'Cerrar comentarios',
    submit: 'Comparte tu opinión',
    submitting: 'Enviando...',
    loginFeedback: 'Inicia sesión antes de enviar tu opinión.',
    selectRating: 'Por favor, selecciona una valoración y luego confirma.',
    writeFeedback: 'Por favor, escribe tu opinión.',
    emailError: 'La opinión se guardó, pero no se pudo enviar la notificación por correo.',
    success: 'Gracias, tu opinión se envió correctamente',
    error: 'No se pudo enviar tu opinión. Inténtalo de nuevo.',
    privacy: 'El correo de la cuenta solo se utilizará para responder a tu mensaje.',
    star: 'estrella',
    stars: 'estrellas'
  },
  ru: {
    button: 'Оставить отзыв',
    brand: 'K-pop world',
    author: 'Этот веб-сайт создан Лейлой Гасановой из Азербайджана.',
    title: 'Поделись отзывом с нами, нам приятно услышать твоё мнение.',
    rating: 'Как бы вы оценили свой опыт?',
    comments: 'Ваш комментарий',
    placeholder: 'Расскажите, что вы думаете о KPOP WORLD...',
    closeFeedback: 'Закрыть окно отзывов',
    submit: 'Поделиться отзывом',
    submitting: 'Отправка...',
    loginFeedback: 'Войдите в аккаунт, прежде чем отправлять отзыв.',
    selectRating: 'Пожалуйста, выберите оценку и затем подтвердите.',
    writeFeedback: 'Пожалуйста, напишите свой отзыв.',
    emailError: 'Отзыв сохранён, но уведомление по электронной почте отправить не удалось.',
    success: 'Спасибо, ваш отзыв успешно отправлен',
    error: 'Не удалось отправить отзыв. Попробуйте ещё раз.',
    privacy: 'Электронная почта аккаунта будет использоваться только для ответа на ваше сообщение.',
    star: 'звезда',
    stars: 'звёзд'
  }
}

function FeedbackWidget({ user, language }) {
  const [isOpen, setIsOpen] = useState(false)
  const [rating, setRating] = useState(0)
  const [comment, setComment] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState('')
  const messageTimerRef = useRef(null)

  const normalizedLang = typeof language === 'string' ? language.toLowerCase().trim() : 'az'
  const currentLang = Object.prototype.hasOwnProperty.call(FEEDBACK_TEXTS, normalizedLang)
    ? normalizedLang
    : 'az'
  const t = FEEDBACK_TEXTS[currentLang]

  const clearMessageTimer = () => {
    if (messageTimerRef.current) {
      clearTimeout(messageTimerRef.current)
      messageTimerRef.current = null
    }
  }

  const showTemporaryMessage = (text, type, autoHideMs = 0) => {
    clearMessageTimer()
    setMessage(text)
    setMessageType(type)

    if (autoHideMs > 0) {
      messageTimerRef.current = setTimeout(() => {
        setMessage('')
        setMessageType('')
        messageTimerRef.current = null
      }, autoHideMs)
    }
  }

  useEffect(() => {
    clearMessageTimer()
    setMessage('')
    setMessageType('')
  }, [currentLang])

  useEffect(() => {
    return () => clearMessageTimer()
  }, [])

  const sendFeedbackNow = async () => {
    if (loading) return

    if (!user) {
      showTemporaryMessage(t.loginFeedback, 'error')
      return
    }

    if (rating === 0) {
      showTemporaryMessage(t.selectRating, 'error')
      return
    }

    if (!comment.trim()) {
      showTemporaryMessage(t.writeFeedback, 'error')
      return
    }

    setLoading(true)
    clearMessageTimer()
    setMessage('')
    setMessageType('')

    try {
      const feedbackComment = comment.trim()

      const { error: insertError } = await supabase
        .from('feedback')
        .insert({
          user_id: user.id,
          email: user.email,
          rating,
          comment: feedbackComment
        })

      if (insertError) throw insertError

      const { error: emailError } = await supabase.functions.invoke(
        'resend-email',
        {
          body: {
            email: user.email,
            rating,
            comment: feedbackComment
          }
        }
      )

      if (emailError) {
        console.error('Email notification error:', emailError)
        showTemporaryMessage(t.emailError, 'error')
      } else {
        showTemporaryMessage(t.success, 'success', 2000)
      }

      setRating(0)
      setComment('')
    } catch (error) {
      console.error('Feedback submission error:', error)
      showTemporaryMessage(t.error, 'error')
    } finally {
      setLoading(false)
    }
  }

  const submitFeedback = async (event) => {
    event.preventDefault()
    await sendFeedbackNow()
  }

  const handleCommentKeyDown = async (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      await sendFeedbackNow()
    }
  }

  return (
    <div className="feedback-widget" lang={currentLang}>
      {isOpen && (
        <section className="feedback-panel" aria-label={t.brand}>
          <div className="feedback-top-bar">
            <button
              type="button"
              className="feedback-close-button"
              onClick={() => {
                setIsOpen(false)
                clearMessageTimer()
                setMessage('')
                setMessageType('')
              }}
              aria-label={t.closeFeedback}
            >
              X
            </button>
            <span className="feedback-author-text">{t.author}</span>
          </div>

          <div className="feedback-panel-header">
            
            <h2>{t.title}</h2>
          </div>

          <form onSubmit={submitFeedback} noValidate>
            <div className="feedback-rating-label">
              {t.rating}
            </div>

            <div className="feedback-stars" role="group" aria-label={t.rating}>
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  className={
                    star <= rating
                      ? 'feedback-star active'
                      : 'feedback-star'
                  }
                  onClick={() => {
                    setRating(star)
                    if (messageType === 'error') {
                      clearMessageTimer()
                      setMessage('')
                      setMessageType('')
                    }
                  }}
                  aria-label={`${star} ${star === 1 ? t.star : t.stars}`}
                >
                  {star <= rating ? '★' : '☆'}
                </button>
              ))}
            </div>

            <label htmlFor="feedback-comment" className="feedback-comment-label">
              {t.comments}
            </label>

            <textarea
              id="feedback-comment"
              value={comment}
              onChange={(event) => {
                setComment(event.target.value)
                if (messageType === 'error') {
                  clearMessageTimer()
                  setMessage('')
                  setMessageType('')
                }
              }}
              onKeyDown={handleCommentKeyDown}
              placeholder={t.placeholder}
              rows={4}
              maxLength={2000}
            />

            <p className="feedback-character-count">
              {comment.length}/2000
            </p>

            {message && (
              <p className={`feedback-message ${messageType}`}>
                {message}
              </p>
            )}

            <div className="feedback-submit-row">
              <button
                type="submit"
                className="feedback-submit-button"
                disabled={loading}
              >
                {loading ? t.submitting : t.submit}
              </button>
            </div>
          </form>

          <p className="feedback-privacy-note">
            {t.privacy}
          </p>
        </section>
      )}

      <button
        type="button"
        className="feedback-floating-button"
        onClick={() => {
          setIsOpen((previous) => !previous)
          clearMessageTimer()
          setMessage('')
          setMessageType('')
        }}
      >
        <span>✉</span>
        {t.button} ({currentLang})
      </button>
    </div>
  )
}

export default FeedbackWidget