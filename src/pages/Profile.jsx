import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabaseClient'
import './Profile.css'

const profileTranslations = {
  az: {
    back: '← Geri',
    logout: 'Çıxış',
    pageTitle: 'Mənim profilim',
    pageSubtitle: 'Şəxsi K-pop məkanına xoş gəlmisən!',
    photoAlt: 'Profil şəkli',
    uploading: 'Yüklənir...',
    changePhoto: 'Profil şəklini dəyiş',
    fanRole: 'K-pop fanatı',
    usernameLabel: 'İstifadəçi adı',
    loading: 'Yüklənir...',
    notAvailable: 'Mövcud deyil',
    notProvided: 'Qeyd edilməyib',
    notAddedYet: 'Hələ əlavə edilməyib',
    defaultBio: 'Özün haqqında digər fanlara yaz',
    ageLabel: 'Yaş',
    favouriteGroupsLabel: 'Sevimli qruplar',
    favouriteArtistsLabel: 'Sevimli artistlər',
    aboutMeLabel: 'Haqqımda',
    editProfile: 'Profili redaktə et',
    usernamePlaceholder: 'İstifadəçi adını daxil et',
    usernameHint: '3–20 simvol. Yalnız hərf, rəqəm və alt xətt.',
    firstNameLabel: 'Ad',
    lastNameLabel: 'Soyad',
    groupsPlaceholder: 'Məsələn: BTS, BLACKPINK',
    artistsPlaceholder: 'Məsələn: Jungkook, IU',
    bioPlaceholder: 'Özün haqqında digər fanlara yaz...',
    saving: 'Yadda saxlanılır...',
    saveChanges: 'Dəyişiklikləri yadda saxla',
    cancel: 'Ləğv et',
    invalidImageType: 'Zəhmət olmasa JPG, PNG və ya WEBP şəkli seç.',
    imageTooLarge: 'Şəkil ölçüsü 2 MB-dan böyük olmamalıdır.',
    photoUpdated: 'Profil şəkli yeniləndi!',
    invalidUsername: 'İstifadəçi adı 3–20 simvol olmalı və yalnız hərf, rəqəm və ya alt xəttdən ibarət olmalıdır.',
    usernameTaken: 'Bu istifadəçi adı artıq tutulub.',
    profileUpdated: 'Profil uğurla yeniləndi!'
  },
  en: {
    back: '← Back',
    logout: 'Log Out',
    pageTitle: 'My Profile',
    pageSubtitle: 'Welcome to your personal K-pop space!',
    photoAlt: 'Profile photo',
    uploading: 'Uploading...',
    changePhoto: 'Change Profile Photo',
    fanRole: 'K-pop Fan',
    usernameLabel: 'Username',
    loading: 'Loading...',
    notAvailable: 'Not available',
    notProvided: 'Not provided',
    notAddedYet: 'Not added yet',
    defaultBio: 'Tell other fans about yourself',
    ageLabel: 'Age',
    favouriteGroupsLabel: 'Favourite Groups',
    favouriteArtistsLabel: 'Favourite Artists',
    aboutMeLabel: 'About Me',
    editProfile: 'Edit Profile',
    usernamePlaceholder: 'Choose your username',
    usernameHint: '3–20 characters. Letters, numbers and underscores only.',
    firstNameLabel: 'First Name',
    lastNameLabel: 'Last Name',
    groupsPlaceholder: 'Example: BTS, BLACKPINK',
    artistsPlaceholder: 'Example: Jungkook, IU',
    bioPlaceholder: 'Tell other fans about yourself...',
    saving: 'Saving...',
    saveChanges: 'Save Changes',
    cancel: 'Cancel',
    invalidImageType: 'Please select a JPG, PNG, or WEBP image.',
    imageTooLarge: 'Image size must be 2 MB or less.',
    photoUpdated: 'Profile photo updated successfully!',
    invalidUsername: 'Username must be 3–20 characters and contain only letters, numbers, or underscores.',
    usernameTaken: 'This username is already taken. Please choose another one.',
    profileUpdated: 'Your profile has been updated successfully!'
  },
  ko: {
    back: '← 뒤로',
    logout: '로그아웃',
    pageTitle: '내 프로필',
    pageSubtitle: '나만의 케이팝 공간에 오신 것을 환영합니다!',
    photoAlt: '프로필 사진',
    uploading: '업로드 중...',
    changePhoto: '프로필 사진 변경',
    fanRole: '케이팝 팬',
    usernameLabel: '사용자 이름',
    loading: '불러오는 중...',
    notAvailable: '없음',
    notProvided: '입력되지 않음',
    notAddedYet: '아직 추가되지 않음',
    defaultBio: '다른 팬들에게 나를 소개해 보세요',
    ageLabel: '나이',
    favouriteGroupsLabel: '좋아하는 그룹',
    favouriteArtistsLabel: '좋아하는 아티스트',
    aboutMeLabel: '자기소개',
    editProfile: '프로필 수정',
    usernamePlaceholder: '사용자 이름을 입력하세요',
    usernameHint: '3~20자. 영문, 숫자, 밑줄(_)만 사용할 수 있습니다.',
    firstNameLabel: '이름',
    lastNameLabel: '성',
    groupsPlaceholder: '예: BTS, BLACKPINK',
    artistsPlaceholder: '예: 정국, 아이유',
    bioPlaceholder: '다른 팬들에게 자신을 소개해 보세요...',
    saving: '저장 중...',
    saveChanges: '변경 사항 저장',
    cancel: '취소',
    invalidImageType: 'JPG, PNG 또는 WEBP 이미지를 선택해 주세요.',
    imageTooLarge: '이미지 크기는 2MB 이하여야 합니다.',
    photoUpdated: '프로필 사진이 업데이트되었습니다!',
    invalidUsername: '사용자 이름은 3~20자이며 영문, 숫자, 밑줄만 사용할 수 있습니다.',
    usernameTaken: '이미 사용 중인 사용자 이름입니다. 다른 이름을 선택해 주세요.',
    profileUpdated: '프로필이 성공적으로 업데이트되었습니다!'
  },
  es: {
    back: '← Atrás',
    logout: 'Cerrar sesión',
    pageTitle: 'Mi perfil',
    pageSubtitle: '¡Bienvenido a tu espacio personal de K-pop!',
    photoAlt: 'Foto de perfil',
    uploading: 'Subiendo...',
    changePhoto: 'Cambiar foto de perfil',
    fanRole: 'Fan de K-pop',
    usernameLabel: 'Nombre de usuario',
    loading: 'Cargando...',
    notAvailable: 'No disponible',
    notProvided: 'No especificado',
    notAddedYet: 'Aún no añadido',
    defaultBio: 'Cuéntales a otros fans sobre ti',
    ageLabel: 'Edad',
    favouriteGroupsLabel: 'Grupos favoritos',
    favouriteArtistsLabel: 'Artistas favoritos',
    aboutMeLabel: 'Sobre mí',
    editProfile: 'Editar perfil',
    usernamePlaceholder: 'Elige tu nombre de usuario',
    usernameHint: 'De 3 a 20 caracteres. Solo letras, números y guiones bajos.',
    firstNameLabel: 'Nombre',
    lastNameLabel: 'Apellido',
    groupsPlaceholder: 'Ejemplo: BTS, BLACKPINK',
    artistsPlaceholder: 'Ejemplo: Jungkook, IU',
    bioPlaceholder: 'Cuéntales a otros fans sobre ti...',
    saving: 'Guardando...',
    saveChanges: 'Guardar cambios',
    cancel: 'Cancelar',
    invalidImageType: 'Selecciona una imagen JPG, PNG o WEBP.',
    imageTooLarge: 'El tamaño de la imagen debe ser de 2 MB o menos.',
    photoUpdated: '¡Foto de perfil actualizada!',
    invalidUsername: 'El nombre de usuario debe tener entre 3 y 20 caracteres y contener solo letras, números o guiones bajos.',
    usernameTaken: 'Este nombre de usuario ya está en uso. Elige otro.',
    profileUpdated: '¡Tu perfil se ha actualizado correctamente!'
  },
  ru: {
    back: '← Назад',
    logout: 'Выйти',
    pageTitle: 'Мой профиль',
    pageSubtitle: 'Добро пожаловать в твоё личное K-pop пространство!',
    photoAlt: 'Фото профиля',
    uploading: 'Загрузка...',
    changePhoto: 'Изменить фото профиля',
    fanRole: 'K-pop фанат',
    usernameLabel: 'Имя пользователя',
    loading: 'Загрузка...',
    notAvailable: 'Недоступно',
    notProvided: 'Не указано',
    notAddedYet: 'Пока не добавлено',
    defaultBio: 'Расскажи другим фанатам о себе',
    ageLabel: 'Возраст',
    favouriteGroupsLabel: 'Любимые группы',
    favouriteArtistsLabel: 'Любимые артисты',
    aboutMeLabel: 'О себе',
    editProfile: 'Редактировать профиль',
    usernamePlaceholder: 'Выберите имя пользователя',
    usernameHint: 'От 3 до 20 символов. Только буквы, цифры и подчёркивание.',
    firstNameLabel: 'Имя',
    lastNameLabel: 'Фамилия',
    groupsPlaceholder: 'Например: BTS, BLACKPINK',
    artistsPlaceholder: 'Например: Jungkook, IU',
    bioPlaceholder: 'Расскажи другим фанатам о себе...',
    saving: 'Сохранение...',
    saveChanges: 'Сохранить изменения',
    cancel: 'Отмена',
    invalidImageType: 'Выберите изображение в формате JPG, PNG или WEBP.',
    imageTooLarge: 'Размер изображения должен быть не более 2 МБ.',
    photoUpdated: 'Фото профиля успешно обновлено!',
    invalidUsername: 'Имя пользователя должно содержать от 3 до 20 символов: только буквы, цифры или подчёркивание.',
    usernameTaken: 'Это имя пользователя уже занято. Выберите другое.',
    profileUpdated: 'Профиль успешно обновлён!'
  }
}

const KPOP_LETTERS = ['K', 'P', 'O', 'P']

function SideKpopWave({ side }) {
  const [waves, setWaves] = useState([])

  const handleClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`

    setWaves((prev) => [
      ...prev.slice(-6),
      {
        id,
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      }
    ])
  }

  return (
    <button
      type="button"
      className={`profile-side-kpop profile-side-${side}`}
      onClick={handleClick}
      aria-label={`KPOP ${side} wave`}
    >
      <span className="profile-side-letters">
        {KPOP_LETTERS.map((letter, index) => (
          <span
            key={`${side}-${index}`}
            className="profile-side-letter"
            style={{ '--letter-delay': `${index * 0.08}s` }}
          >
            {letter}
          </span>
        ))}
      </span>
      {waves.map((w) => (
        <span
          key={w.id}
          className="profile-wave-circle"
          style={{ left: `${w.x}px`, top: `${w.y}px` }}
        />
      ))}
    </button>
  )
}

function Profile({ user, language = 'az' }) {
  const navigate = useNavigate()
  const [currentLang, setCurrentLang] = useState(() => {
    const saved = localStorage.getItem('kpop-world-language')
    return profileTranslations[saved]
      ? saved
      : profileTranslations[language]
        ? language
        : 'az'
  })

  useEffect(() => {
    if (language && profileTranslations[language]) {
      setCurrentLang(language)
    }
  }, [language])

  useEffect(() => {
    const syncLang = () => {
      const saved = localStorage.getItem('kpop-world-language')
      if (saved && profileTranslations[saved]) {
        setCurrentLang(saved)
      }
    }
    window.addEventListener('storage', syncLang)
    window.addEventListener('focus', syncLang)
    return () => {
      window.removeEventListener('storage', syncLang)
      window.removeEventListener('focus', syncLang)
    }
  }, [])

  const t = profileTranslations[currentLang] || profileTranslations.az

  const [editing, setEditing] = useState(false)
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [message, setMessage] = useState('')
  const [avatarUrl, setAvatarUrl] = useState('')
  const [username, setUsername] = useState('')
  const [usernameLoading, setUsernameLoading] = useState(true)

  const [profile, setProfile] = useState({
    firstName: user?.user_metadata?.first_name || '',
    lastName: user?.user_metadata?.last_name || '',
    favouriteGroups: user?.user_metadata?.favourite_groups || '',
    favouriteArtists: user?.user_metadata?.favourite_artists || '',
    bio: user?.user_metadata?.bio || ''
  })

  const age = user?.user_metadata?.age || t.notProvided

  useEffect(() => {
    const loadProfile = async () => {
      if (!user?.id) return

      setUsernameLoading(true)

      const { data, error } = await supabase
        .from('profiles')
        .select('username')
        .eq('auth_user_id', user.id)
        .maybeSingle()

      if (error) {
        setMessage(error.message)
      } else if (data) {
        setUsername(data.username || '')
      }

      setUsernameLoading(false)
    }

    const loadProfilePhoto = async () => {
      const photoPath = user?.user_metadata?.profile_photo_path

      if (!photoPath) return

      const { data, error } = await supabase.storage
        .from('profile-photos')
        .createSignedUrl(photoPath, 3600)

      if (!error && data?.signedUrl) {
        setAvatarUrl(data.signedUrl)
      }
    }

    loadProfile()
    loadProfilePhoto()
  }, [user])

  const handlePhotoUpload = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp']

    if (!allowedTypes.includes(file.type)) {
      setMessage(t.invalidImageType)
      e.target.value = ''
      return
    }

    if (file.size > 2 * 1024 * 1024) {
      setMessage(t.imageTooLarge)
      e.target.value = ''
      return
    }

    setUploading(true)
    setMessage('')

    const extension = file.type === 'image/jpeg'
      ? 'jpg'
      : file.type === 'image/png'
        ? 'png'
        : 'webp'

    const filePath = `${user.id}/avatar.${extension}`

    const { error: uploadError } = await supabase.storage
      .from('profile-photos')
      .upload(filePath, file, {
        upsert: true,
        contentType: file.type,
        cacheControl: '3600'
      })

    if (uploadError) {
      setMessage(uploadError.message)
      setUploading(false)
      e.target.value = ''
      return
    }

    const { error: updateError } = await supabase.auth.updateUser({
      data: {
        ...user.user_metadata,
        profile_photo_path: filePath
      }
    })

    if (updateError) {
      setMessage(updateError.message)
      setUploading(false)
      e.target.value = ''
      return
    }

    const { data, error: urlError } = await supabase.storage
      .from('profile-photos')
      .createSignedUrl(filePath, 3600)

    if (urlError) {
      setMessage(urlError.message)
    } else {
      setAvatarUrl(data.signedUrl)
      setMessage(t.photoUpdated)
    }

    setUploading(false)
    e.target.value = ''
  }

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value
    })
  }

  const handleSave = async (e) => {
    e.preventDefault()

    const cleanUsername = username.trim()

    if (!/^[a-zA-Z0-9_]{3,20}$/.test(cleanUsername)) {
      setMessage(t.invalidUsername)
      return
    }

    setSaving(true)
    setMessage('')

    const { error: usernameError } = await supabase
      .from('profiles')
      .update({ username: cleanUsername })
      .eq('auth_user_id', user.id)

    if (usernameError) {
      if (usernameError.code === '23505') {
        setMessage(t.usernameTaken)
      } else {
        setMessage(usernameError.message)
      }

      setSaving(false)
      return
    }

    const { error: profileError } = await supabase.auth.updateUser({
      data: {
        ...user.user_metadata,
        first_name: profile.firstName,
        last_name: profile.lastName,
        favourite_groups: profile.favouriteGroups,
        favourite_artists: profile.favouriteArtists,
        bio: profile.bio
      }
    })

    setSaving(false)

    if (profileError) {
      setMessage(profileError.message)
      return
    }

    setUsername(cleanUsername)
    setEditing(false)
    setMessage(t.profileUpdated)
  }

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut()

    if (error) {
      setMessage(error.message)
      return
    }

    navigate('/')
  }

  return (
    <div className="profile-page">
      <SideKpopWave side="left" />
      <SideKpopWave side="right" />

      <header className="profile-header">
        <button
          type="button"
          className="profile-back-btn"
          onClick={() => navigate('/')}
        >
          {t.back}
        </button>

        <h1 className="profile-brand-title">
          <span className="profile-logo-microphone">🎤</span>
          <span>KPOP WORLD</span>
        </h1>

        <button
          type="button"
          className="profile-logout-btn"
          onClick={handleLogout}
        >
          {t.logout}
        </button>
      </header>

      <main className="profile-container">
        <h2>{t.pageTitle}</h2>
        <p>{t.pageSubtitle}</p>

        <div className="profile-card">
          <div className="profile-top-row">
            <div className="profile-avatar-block">
              <div className="profile-avatar">
                {avatarUrl ? (
                  <img
                    src={avatarUrl}
                    alt={t.photoAlt}
                    className="profile-photo"
                  />
                ) : (
                  '🎤'
                )}
              </div>

              <label className="photo-upload-label">
                {uploading ? t.uploading : t.changePhoto}
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handlePhotoUpload}
                  disabled={uploading}
                />
              </label>
            </div>

            <div className="profile-identity-block">
              <h3>{profile.firstName} {profile.lastName}</h3>
              <p className="profile-role-badge">{t.fanRole}</p>

              <div className="profile-username">
                <span>{t.usernameLabel}</span>
                <strong>
                  {usernameLoading ? t.loading : username || t.notAvailable}
                </strong>
              </div>
            </div>
          </div>

          {editing ? (
            <form className="profile-edit-form" onSubmit={handleSave}>
              <div className="profile-edit-grid">
                <div>
                  <label>{t.usernameLabel}</label>
                  <input
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder={t.usernamePlaceholder}
                    minLength="3"
                    maxLength="20"
                    required
                  />
                  <small>{t.usernameHint}</small>
                </div>

                <div>
                  <label>{t.firstNameLabel}</label>
                  <input
                    name="firstName"
                    value={profile.firstName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div>
                  <label>{t.lastNameLabel}</label>
                  <input
                    name="lastName"
                    value={profile.lastName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div>
                  <label>{t.favouriteGroupsLabel}</label>
                  <input
                    name="favouriteGroups"
                    placeholder={t.groupsPlaceholder}
                    value={profile.favouriteGroups}
                    onChange={handleChange}
                  />
                </div>

                <div className="profile-edit-full">
                  <label>{t.favouriteArtistsLabel}</label>
                  <input
                    name="favouriteArtists"
                    placeholder={t.artistsPlaceholder}
                    value={profile.favouriteArtists}
                    onChange={handleChange}
                  />
                </div>

                <div className="profile-edit-full">
                  <label>{t.aboutMeLabel}</label>
                  <textarea
                    name="bio"
                    placeholder={t.bioPlaceholder}
                    value={profile.bio}
                    onChange={handleChange}
                    rows="4"
                  />
                </div>
              </div>

              {message && <p className="profile-status-msg" role="status">{message}</p>}

              <div className="profile-actions-row">
                <button
                  type="submit"
                  className="edit-profile"
                  disabled={saving || usernameLoading}
                >
                  {saving ? t.saving : t.saveChanges}
                </button>

                <button
                  type="button"
                  className="cancel-edit"
                  onClick={() => {
                    setEditing(false)
                    setMessage('')
                  }}
                >
                  {t.cancel}
                </button>
              </div>
            </form>
          ) : (
            <>
              <div className="profile-details">
                <div>
                  <strong>{t.ageLabel}</strong>
                  <p>{age}</p>
                </div>

                <div>
                  <strong>{t.favouriteGroupsLabel}</strong>
                  <p>{profile.favouriteGroups || t.notAddedYet}</p>
                </div>

                <div>
                  <strong>{t.favouriteArtistsLabel}</strong>
                  <p>{profile.favouriteArtists || t.notAddedYet}</p>
                </div>

                <div>
                  <strong>{t.aboutMeLabel}</strong>
                  <p>{profile.bio || t.defaultBio}</p>
                </div>
              </div>

              {message && <p className="profile-status-msg" role="status">{message}</p>}

              <button
                type="button"
                className="edit-profile"
                onClick={() => setEditing(true)}
              >
                {t.editProfile}
              </button>
            </>
          )}
        </div>
      </main>
    </div>
  )
}

export default Profile
