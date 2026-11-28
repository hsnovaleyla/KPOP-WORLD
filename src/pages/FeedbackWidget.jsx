
import { useEffect, useState } from 'react'
import { supabase } from '../supabaseClient'
import './FeedbackWidget.css'

const translations = {
  az: {
    button: 'Rəy bildir',
    title: 'Rəyini bizimlə bölüş',
    subtitle: 'Fikirlərini eşitmək istərdik!',
    rating: 'Təcrübəni necə qiymətləndirərdin?',
    comments: 'Şərhlərin',
    placeholder: 'KPOP WORLD haqqında fikirlərini bizimlə bölüş...',
    submitting: 'Göndərilir...',
    submit: 'Rəyi göndər',
    privacy: 'Rəyin və hesab e-poçtun yalnız mesajına cavab vermək üçün istifadə olunacaq.',
    loginError: 'Rəy göndərməzdən əvvəl hesabına daxil ol.',
    ratingError: 'Zəhmət olmasa, qiymətləndirmə seç.',
    commentError: 'Zəhmət olmasa, rəyini yaz.',
    emailError: 'Rəyin yadda saxlanıldı, lakin e-poçt bildirişi göndərilə bilmədi.',
    success: 'Təşəkkürlər! Rəyin uğurla göndərildi.',
    submitError: 'Rəyin göndərilə bilmədi. Yenidən cəhd et.',
    close: 'Rəy pəncərəsini bağla'
  },

  en: {
    button: 'Feedback',
    title: 'Share Your Feedback',
    subtitle: 'We would love to hear your thoughts!',
    rating: 'How would you rate your experience?',
    comments: 'Your comments',
    placeholder: 'Tell us what you think about KPOP WORLD...',
    submitting: 'Submitting...',
    submit: 'Submit Feedback',
    privacy: 'Your feedback and account email will only be used to respond to your message.',
    loginError: 'Please log in before submitting feedback.',
    ratingError: 'Please select a rating.',
    commentError: 'Please write your feedback.',
    emailError: 'Feedback saved, but email notification could not be sent.',
    success: 'Thank you! Your feedback has been submitted successfully.',
    submitError: 'Your feedback could not be submitted. Please try again.',
    close: 'Close feedback'
  },

  ru: {
    button: 'Отзывы',
    title: 'Поделитесь своим мнением',
    subtitle: 'Нам важно узнать ваши мысли!',
    rating: 'Как вы оцениваете свой опыт?',
    comments: 'Ваш комментарий',
    placeholder: 'Расскажите, что вы думаете о KPOP WORLD...',
    submitting: 'Отправка...',
    submit: 'Отправить отзыв',
    privacy: 'Ваш отзыв и электронная почта аккаунта будут использоваться только для ответа на ваше сообщение.',
    loginError: 'Войдите в аккаунт, прежде чем отправлять отзыв.',
    ratingError: 'Пожалуйста, выберите оценку.',
    commentError: 'Пожалуйста, напишите свой отзыв.',
    emailError: 'Отзыв сохранён, но уведомление по электронной почте не удалось отправить.',
    success: 'Спасибо! Ваш отзыв успешно отправлен.',
    submitError: 'Не удалось отправить отзыв. Попробуйте ещё раз.',
    close: 'Закрыть окно отзывов'
  },

  es: {
    button: 'Opiniones',
    title: 'Comparte tu opinión',
    subtitle: '¡Nos encantaría conocer tus pensamientos!',
    rating: '¿Cómo calificarías tu experiencia?',
    comments: 'Tus comentarios',
    placeholder: 'Cuéntanos qué piensas sobre KPOP WORLD...',
    submitting: 'Enviando...',
    submit: 'Enviar opinión',
    privacy: 'Tu opinión y el correo electrónico de tu cuenta solo se utilizarán para responder a tu mensaje.',
    loginError: 'Inicia sesión antes de enviar tu opinión.',
    ratingError: 'Por favor, selecciona una valoración.',
    commentError: 'Por favor, escribe tu opinión.',
    emailError: 'La opinión se guardó, pero no se pudo enviar la notificación por correo electrónico.',
    success: '¡Gracias! Tu opinión se ha enviado correctamente.',
    submitError: 'No se pudo enviar tu opinión. Inténtalo de nuevo.',
    close: 'Cerrar ventana de opiniones'
  },

  ko: {
    button: '피드백',
    title: '의견을 공유해 주세요',
    subtitle: '여러분의 생각을 듣고 싶어요!',
    rating: '이용 경험은 어떠셨나요?',
    comments: '의견',
    placeholder: 'KPOP WORLD에 대한 생각을 알려주세요...',
    submitting: '전송 중...',
    submit: '피드백 보내기',
    privacy: '피드백과 계정 이메일은 메시지에 답변하기 위한 용도로만 사용됩니다.',
    loginError: '피드백을 보내려면 먼저 로그인해 주세요.',
    ratingError: '평점을 선택해 주세요.',
    commentError: '피드백 내용을 작성해 주세요.',
    emailError: '피드백은 저장되었지만 이메일 알림을 보내지 못했습니다.',
    success: '감사합니다! 피드백이 성공적으로 전송되었습니다.',
    submitError: '피드백을 전송하지 못했습니다. 다시 시도해 주세요.',
    close: '피드백 창 닫기'
  }
}

function FeedbackWidget({ user }) {
  const [isOpen, setIsOpen] = useState(false)
  const [rating, setRating] = useState(0)
  const [comment, setComment] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState('')

  const [language, setLanguage] = useState(() => {
    const savedLanguage =
      localStorage.getItem('kpop-world-language') || 'en'

    return translations[savedLanguage] ? savedLanguage : 'en'
  })

  const t = translations[language] || translations.en

  useEffect(() => {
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

  const submitFeedback = async (event) => {
    event.preventDefault()

    if (!user) {
      setMessage(t.loginError)
      setMessageType('error')
      return
    }

    if (rating === 0) {
      setMessage(t.ratingError)
      setMessageType('error')
      return
    }

    if (!comment.trim()) {
      setMessage(t.commentError)
      setMessageType('error')
      return
    }

    setLoading(true)
    setMessage('')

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
      setMessage(t.submitError)
      setMessageType('error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="feedback-widget">
      <button
        type="button"
        className="feedback-floating-button"
        onClick={() => {
          setIsOpen(!isOpen)
          setMessage('')
        }}
      >
        <span>✉</span>
        {t.button}
      </button>

      {isOpen && (
        <section className="feedback-panel">
          <div className="feedback-panel-header">
            <div>
              <span className="feedback-small-label">
                KPOP WORLD
              </span>

              <h2>{t.title}</h2>
              <p>{t.subtitle}</p>
            </div>

            <button
              type="button"
              className="feedback-close-button"
              onClick={() => setIsOpen(false)}
              aria-label={t.close}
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
                  aria-label={`${star} ${star === 1 ? 'star' : 'stars'}`}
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
