import { useState, useEffect } from 'react'
import { supabase } from '../supabaseClient'
import './FeedbackWidget.css'

const FEEDBACK_TEXTS = {
  az: {
    button: 'Rəy bildir',
    title: 'Rəyini bizimlə paylaş',
    description: 'Fikirlərini eşitmək bizim üçün çox xoşdur!',
    rating: 'Təcrübəmizi necə qiymətləndirərdin?',
    comments: 'Şərhlərin',
    placeholder: 'KPOP WORLD haqqında fikirlərini yaz...',
    closeFeedback: 'Rəy bölməsini bağla',
    submit: 'Rəyi göndər',
    submitting: 'Göndərilir...',
    loginFeedback: 'Rəy göndərməzdən əvvəl hesabına daxil ol.',
    selectRating: 'Zəhmət olmasa, qiymət seç.',
    writeFeedback: 'Zəhmət olmasa, rəyini yaz.',
    emailError: 'Rəyin yadda saxlanıldı, lakin e-poçt bildirişi göndərilə bilmədi.',
    success: 'Təşəkkürlər! Rəyin uğurla göndərildi.',
    error: 'Rəyini göndərmək mümkün olmadı. Yenidən cəhd et.',
    privacy: 'Rəyin və hesab e-poçtun yalnız mesajına cavab vermək üçün istifadə olunacaq.',
    star: 'ulduz',
    stars: 'ulduz'
  },
  en: {
    button: 'Feedback',
    title: 'Share Your Feedback',
    description: 'We would love to hear your thoughts!',
    rating: 'How would you rate your experience?',
    comments: 'Your comments',
    placeholder: 'Tell us what you think about KPOP WORLD...',
    closeFeedback: 'Close feedback',
    submit: 'Submit Feedback',
    submitting: 'Submitting...',
    loginFeedback: 'Please log in before submitting feedback.',
    selectRating: 'Please select a rating.',
    writeFeedback: 'Please write your feedback.',
    emailError: 'Feedback saved, but email notification could not be sent.',
    success: 'Thank you! Your feedback has been submitted successfully.',
    error: 'Your feedback could not be submitted. Please try again.',
    privacy: 'Your feedback and account email will only be used to respond to your message.',
    star: 'star',
    stars: 'stars'
  },
  ko: {
    button: '의견 보내기',
    title: '여러분의 의견을 공유해 주세요',
    description: '여러분의 소중한 의견을 듣고 싶어요!',
    rating: '이용 경험을 어떻게 평가하시나요?',
    comments: '의견',
    placeholder: 'KPOP WORLD에 대한 생각을 들려주세요...',
    closeFeedback: '의견 창 닫기',
    submit: '의견 보내기',
    submitting: '전송 중...',
    loginFeedback: '의견을 보내려면 먼저 로그인해 주세요.',
    selectRating: '평점을 선택해 주세요.',
    writeFeedback: '의견을 작성해 주세요.',
    emailError: '의견은 저장되었지만 이메일 알림을 보내지 못했습니다.',
    success: '감사합니다! 의견이 성공적으로 전송되었습니다.',
    error: '의견을 전송하지 못했습니다. 다시 시도해 주세요.',
    privacy: '의견과 계정 이메일은 메시지에 답변하기 위한 용도로만 사용됩니다.',
    star: '별',
    stars: '별'
  },
  es: {
    button: 'Enviar opinión',
    title: 'Comparte tu opinión',
    description: '¡Nos encantaría conocer tus pensamientos!',
    rating: '¿Cómo calificarías tu experiencia?',
    comments: 'Tus comentarios',
    placeholder: 'Cuéntanos qué piensas sobre KPOP WORLD...',
    closeFeedback: 'Cerrar comentarios',
    submit: 'Enviar opinión',
    submitting: 'Enviando...',
    loginFeedback: 'Inicia sesión antes de enviar tu opinión.',
    selectRating: 'Por favor, selecciona una valoración.',
    writeFeedback: 'Por favor, escribe tu opinión.',
    emailError: 'La opinión se guardó, pero no se pudo enviar la notificación por correo.',
    success: '¡Gracias! Tu opinión se ha enviado correctamente.',
    error: 'No se pudo enviar tu opinión. Inténtalo de nuevo.',
    privacy: 'Tu opinión y el correo de tu cuenta solo se utilizarán para responder a tu mensaje.',
    star: 'estrella',
    stars: 'estrellas'
  },
  ru: {
    button: 'Оставить отзыв',
    title: 'Поделитесь своим мнением',
    description: 'Нам очень важно ваше мнение!',
    rating: 'Как бы вы оценили свой опыт?',
    comments: 'Ваш комментарий',
    placeholder: 'Расскажите, что вы думаете о KPOP WORLD...',
    closeFeedback: 'Закрыть окно отзывов',
    submit: 'Отправить отзыв',
    submitting: 'Отправка...',
    loginFeedback: 'Войдите в аккаунт, прежде чем отправлять отзыв.',
    selectRating: 'Пожалуйста, выберите оценку.',
    writeFeedback: 'Пожалуйста, напишите свой отзыв.',
    emailError: 'Отзыв сохранён, но уведомление по электронной почте отправить не удалось.',
    success: 'Спасибо! Ваш отзыв успешно отправлен.',
    error: 'Не удалось отправить отзыв. Попробуйте ещё раз.',
    privacy: 'Ваш отзыв и электронная почта аккаунта будут использоваться только для ответа на ваше сообщение.',
    star: 'звезда',
    stars: 'звёзд'
  }
}

function resolveLanguage(candidate) {
  if (typeof candidate === 'string') {
    const cleaned = candidate.toLowerCase().trim()
    if (Object.prototype.hasOwnProperty.call(FEEDBACK_TEXTS, cleaned)) {
      return cleaned
    }
    const shortCode = cleaned.slice(0, 2)
    if (Object.prototype.hasOwnProperty.call(FEEDBACK_TEXTS, shortCode)) {
      return shortCode
    }
  }
  return null
}

function FeedbackWidget({ user, language }) {
  const [isOpen, setIsOpen] = useState(false)
  const [rating, setRating] = useState(0)
  const [comment, setComment] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState('')

  const [activeLang, setActiveLang] = useState(() => {
    return (
      resolveLanguage(language) ||
      resolveLanguage(localStorage.getItem('kpop-world-language')) ||
      resolveLanguage(localStorage.getItem('language')) ||
      'az'
    )
  })

  useEffect(() => {
    const fromProp = resolveLanguage(language)
    if (fromProp) {
      setActiveLang((prev) => (prev === fromProp ? prev : fromProp))
    }
  }, [language])

  useEffect(() => {
    const readStoredLang = () => {
      const fromStorage =
        resolveLanguage(localStorage.getItem('kpop-world-language')) ||
        resolveLanguage(localStorage.getItem('language')) ||
        resolveLanguage(localStorage.getItem('lang'))
      if (fromStorage) {
        setActiveLang((prev) => (prev === fromStorage ? prev : fromStorage))
      }
    }

    const handleCustomLangEvent = (e) => {
      const fromEvent = resolveLanguage(e?.detail)
      if (fromEvent) {
        setActiveLang(fromEvent)
      } else {
        readStoredLang()
      }
    }

    readStoredLang()
    window.addEventListener('storage', readStoredLang)
    window.addEventListener('kpop-language-change', handleCustomLangEvent)

    const pollInterval = setInterval(readStoredLang, 250)

    return () => {
      window.removeEventListener('storage', readStoredLang)
      window.removeEventListener('kpop-language-change', handleCustomLangEvent)
      clearInterval(pollInterval)
    }
  }, [])

  const t = FEEDBACK_TEXTS[activeLang] || FEEDBACK_TEXTS.az

  useEffect(() => {
    setMessage('')
    setMessageType('')
  }, [activeLang])

  const submitFeedback = async (event) => {
    event.preventDefault()

    if (!user) {
      setMessage(t.loginFeedback)
      setMessageType('error')
      return
    }

    if (rating === 0) {
      setMessage(t.selectRating)
      setMessageType('error')
      return
    }

    if (!comment.trim()) {
      setMessage(t.writeFeedback)
      setMessageType('error')
      return
    }

    setLoading(true)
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
        setMessage(t.emailError)
        setMessageType('error')
      } else {
        setMessage(t.success)
        setMessageType('success')
      }

      setRating(0)
      setComment('')
    } catch (error) {
      console.error('Feedback submission error:', error)
      setMessage(t.error)
      setMessageType('error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="feedback-widget" lang={activeLang}>
      <button
        type="button"
        className="feedback-floating-button"
        onClick={() => {
          setIsOpen((previous) => !previous)
          setMessage('')
          setMessageType('')
        }}
      >
        <span>✉</span>
        {t.button} ({activeLang})
      </button>

      {isOpen && (
        <section className="feedback-panel">
          <div className="feedback-panel-header">
            <div>
              <span className="feedback-small-label">KPOP WORLD</span>
              <h2>{t.title}</h2>
              <p>{t.description}</p>
            </div>

            <button
              type="button"
              className="feedback-close-button"
              onClick={() => setIsOpen(false)}
              aria-label={t.closeFeedback}
            >
              ×
            </button>
          </div>

          <form onSubmit={submitFeedback}>
            <label className="feedback-rating-label">
              {t.rating}
            </label>

            <div className="feedback-stars">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  className={
                    star <= rating
                      ? 'feedback-star active'
                      : 'feedback-star'
                  }
                  onClick={() => setRating(star)}
                  aria-label={`${star} ${star === 1 ? t.star : t.stars}`}
                >
                  ★
                </button>
              ))}
            </div>

            <label htmlFor="feedback-comment">
              {t.comments}
            </label>

            <textarea
              id="feedback-comment"
              value={comment}
              onChange={(event) => setComment(event.target.value)}
              placeholder={t.placeholder}
              rows={5}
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

            <button
              type="submit"
              className="feedback-submit-button"
              disabled={loading}
            >
              {loading ? t.submitting : t.submit}
            </button>
          </form>

          <p className="feedback-privacy-note">
            {t.privacy}
          </p>
        </section>
      )}
    </div>
  )
}

export default FeedbackWidget