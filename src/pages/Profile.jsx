
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabaseClient'
import './Profile.css'

const translations = {
  az: {
    back: 'Geri',
    logout: 'Çıxış',
    myProfile: 'Mənim profilim',
    welcome: 'Şəxsi K-pop məkanına xoş gəlmisən!',
    profileAlt: 'Profil şəkli',
    uploading: 'Yüklənir...',
    changePhoto: 'Profil şəklini dəyiş',
    fan: 'K-pop fanatı',
    username: 'İstifadəçi adı',
    loading: 'Yüklənir...',
    notAvailable: 'Mövcud deyil',
    chooseUsername: 'İstifadəçi adını seç',
    usernameRules: '3–20 simvol. Yalnız hərflər, rəqəmlər və alt xətt istifadə edilə bilər.',
    firstName: 'Ad',
    lastName: 'Soyad',
    favouriteGroups: 'Sevimli K-pop qrupları',
    groupsPlaceholder: 'Məsələn: BTS, BLACKPINK',
    favouriteArtists: 'Sevimli artistlər',
    artistsPlaceholder: 'Məsələn: Jungkook, IU',
    aboutMe: 'Haqqımda',
    bioPlaceholder: 'Digər fanatlara özün haqqında danış...',
    saving: 'Yadda saxlanılır...',
    save: 'Dəyişiklikləri yadda saxla',
    cancel: 'Ləğv et',
    age: 'Yaş',
    notProvided: 'Qeyd edilməyib',
    notAdded: 'Hələ əlavə edilməyib',
    tellAbout: 'Digər fanatlara özün haqqında danış',
    edit: 'Profili redaktə et',
    usernameError: 'İstifadəçi adı 3–20 simvol olmalı və yalnız hərflər, rəqəmlər və alt xətdən ibarət olmalıdır.',
    usernameTaken: 'Bu istifadəçi adı artıq istifadə olunur. Başqa ad seç.',
    profileUpdated: 'Profilin uğurla yeniləndi!',
    photoUpdated: 'Profil şəkli uğurla yeniləndi!',
    photoTypeError: 'Zəhmət olmasa, JPG, PNG və ya WEBP şəkli seç.',
    photoSizeError: 'Şəklin ölçüsü 2 MB və ya daha az olmalıdır.'
  },

  en: {
    back: 'Back',
    logout: 'Log Out',
    myProfile: 'My Profile',
    welcome: 'Welcome to your personal K-pop space!',
    profileAlt: 'Profile',
    uploading: 'Uploading...',
    changePhoto: 'Change Profile Photo',
    fan: 'K-pop Fan',
    username: 'Username',
    loading: 'Loading...',
    notAvailable: 'Not available',
    chooseUsername: 'Choose your username',
    usernameRules: '3–20 characters. Letters, numbers and underscores only.',
    firstName: 'First Name',
    lastName: 'Last Name',
    favouriteGroups: 'Favourite K-pop Groups',
    groupsPlaceholder: 'Example: BTS, BLACKPINK',
    favouriteArtists: 'Favourite Artists',
    artistsPlaceholder: 'Example: Jungkook, IU',
    aboutMe: 'About Me',
    bioPlaceholder: 'Tell other fans about yourself...',
    saving: 'Saving...',
    save: 'Save Changes',
    cancel: 'Cancel',
    age: 'Age',
    notProvided: 'Not provided',
    notAdded: 'Not added yet',
    tellAbout: 'Tell other fans about yourself',
    edit: 'Edit Profile',
    usernameError: 'Username must be 3–20 characters and contain only letters, numbers, or underscores.',
    usernameTaken: 'This username is already taken. Please choose another one.',
    profileUpdated: 'Your profile has been updated successfully!',
    photoUpdated: 'Profile photo updated successfully!',
    photoTypeError: 'Please select a JPG, PNG, or WEBP image.',
    photoSizeError: 'Image size must be 2 MB or less.'
  },

  ru: {
    back: 'Назад',
    logout: 'Выйти',
    myProfile: 'Мой профиль',
    welcome: 'Добро пожаловать в твоё личное пространство K-pop!',
    profileAlt: 'Профиль',
    uploading: 'Загрузка...',
    changePhoto: 'Изменить фото профиля',
    fan: 'Фанат K-pop',
    username: 'Имя пользователя',
    loading: 'Загрузка...',
    notAvailable: 'Недоступно',
    chooseUsername: 'Выбери имя пользователя',
    usernameRules: 'От 3 до 20 символов. Только буквы, цифры и нижнее подчёркивание.',
    firstName: 'Имя',
    lastName: 'Фамилия',
    favouriteGroups: 'Любимые K-pop группы',
    groupsPlaceholder: 'Например: BTS, BLACKPINK',
    favouriteArtists: 'Любимые артисты',
    artistsPlaceholder: 'Например: Jungkook, IU',
    aboutMe: 'Обо мне',
    bioPlaceholder: 'Расскажи другим фанатам о себе...',
    saving: 'Сохранение...',
    save: 'Сохранить изменения',
    cancel: 'Отмена',
    age: 'Возраст',
    notProvided: 'Не указано',
    notAdded: 'Пока не добавлено',
    tellAbout: 'Расскажи другим фанатам о себе',
    edit: 'Редактировать профиль',
    usernameError: 'Имя пользователя должно содержать от 3 до 20 символов: только буквы, цифры и нижнее подчёркивание.',
    usernameTaken: 'Это имя пользователя уже занято. Выбери другое.',
    profileUpdated: 'Твой профиль успешно обновлён!',
    photoUpdated: 'Фото профиля успешно обновлено!',
    photoTypeError: 'Пожалуйста, выбери изображение JPG, PNG или WEBP.',
    photoSizeError: 'Размер изображения должен быть не более 2 МБ.'
  },

  es: {
    back: 'Volver',
    logout: 'Cerrar sesión',
    myProfile: 'Mi perfil',
    welcome: '¡Bienvenido a tu espacio personal de K-pop!',
    profileAlt: 'Perfil',
    uploading: 'Subiendo...',
    changePhoto: 'Cambiar foto de perfil',
    fan: 'Fan de K-pop',
    username: 'Nombre de usuario',
    loading: 'Cargando...',
    notAvailable: 'No disponible',
    chooseUsername: 'Elige tu nombre de usuario',
    usernameRules: 'De 3 a 20 caracteres. Solo letras, números y guiones bajos.',
    firstName: 'Nombre',
    lastName: 'Apellido',
    favouriteGroups: 'Grupos de K-pop favoritos',
    groupsPlaceholder: 'Ejemplo: BTS, BLACKPINK',
    favouriteArtists: 'Artistas favoritos',
    artistsPlaceholder: 'Ejemplo: Jungkook, IU',
    aboutMe: 'Sobre mí',
    bioPlaceholder: 'Cuéntales a otros fans sobre ti...',
    saving: 'Guardando...',
    save: 'Guardar cambios',
    cancel: 'Cancelar',
    age: 'Edad',
    notProvided: 'No indicado',
    notAdded: 'Aún no añadido',
    tellAbout: 'Cuéntales a otros fans sobre ti',
    edit: 'Editar perfil',
    usernameError: 'El nombre de usuario debe tener entre 3 y 20 caracteres y contener solo letras, números o guiones bajos.',
    usernameTaken: 'Este nombre de usuario ya está en uso. Elige otro.',
    profileUpdated: '¡Tu perfil se ha actualizado correctamente!',
    photoUpdated: '¡La foto de perfil se ha actualizado correctamente!',
    photoTypeError: 'Por favor, selecciona una imagen JPG, PNG o WEBP.',
    photoSizeError: 'La imagen debe tener un tamaño máximo de 2 MB.'
  },

  ko: {
    back: '뒤로',
    logout: '로그아웃',
    myProfile: '내 프로필',
    welcome: '나만의 K-pop 공간에 오신 것을 환영합니다!',
    profileAlt: '프로필',
    uploading: '업로드 중...',
    changePhoto: '프로필 사진 변경',
    fan: 'K-pop 팬',
    username: '사용자 이름',
    loading: '불러오는 중...',
    notAvailable: '사용할 수 없음',
    chooseUsername: '사용자 이름을 선택하세요',
    usernameRules: '3~20자. 영문자, 숫자, 밑줄만 사용할 수 있습니다.',
    firstName: '이름',
    lastName: '성',
    favouriteGroups: '좋아하는 K-pop 그룹',
    groupsPlaceholder: '예: BTS, BLACKPINK',
    favouriteArtists: '좋아하는 아티스트',
    artistsPlaceholder: '예: Jungkook, IU',
    aboutMe: '자기소개',
    bioPlaceholder: '다른 팬들에게 자신을 소개해 보세요...',
    saving: '저장 중...',
    save: '변경 사항 저장',
    cancel: '취소',
    age: '나이',
    notProvided: '입력되지 않음',
    notAdded: '아직 추가되지 않음',
    tellAbout: '다른 팬들에게 자신을 소개해 보세요',
    edit: '프로필 수정',
    usernameError: '사용자 이름은 3~20자여야 하며 영문자, 숫자 또는 밑줄만 사용할 수 있습니다.',
    usernameTaken: '이미 사용 중인 사용자 이름입니다. 다른 이름을 선택해 주세요.',
    profileUpdated: '프로필이 성공적으로 업데이트되었습니다!',
    photoUpdated: '프로필 사진이 성공적으로 업데이트되었습니다!',
    photoTypeError: 'JPG, PNG 또는 WEBP 이미지를 선택해 주세요.',
    photoSizeError: '이미지 크기는 2MB 이하여야 합니다.'
  }
}

function Profile({ user }) {
  const navigate = useNavigate()

  const [editing, setEditing] = useState(false)
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [message, setMessage] = useState('')
  const [avatarUrl, setAvatarUrl] = useState('')
  const [username, setUsername] = useState('')
  const [usernameLoading, setUsernameLoading] = useState(true)

  const [language, setLanguage] = useState(() => {
    const savedLanguage =
      localStorage.getItem('kpop-world-language') || 'en'

    return translations[savedLanguage] ? savedLanguage : 'en'
  })

  const t = translations[language] || translations.en

  const [profile, setProfile] = useState({
    firstName: user?.user_metadata?.first_name || '',
    lastName: user?.user_metadata?.last_name || '',
    favouriteGroups: user?.user_metadata?.favourite_groups || '',
    favouriteArtists: user?.user_metadata?.favourite_artists || '',
    bio: user?.user_metadata?.bio || ''
  })

  const age = user?.user_metadata?.age || t.notProvided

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
      setMessage(t.photoTypeError)
      e.target.value = ''
      return
    }

    if (file.size > 2 * 1024 * 1024) {
      setMessage(t.photoSizeError)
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
      setMessage(t.usernameError)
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
      <header className="profile-header">
        <button
          type="button"
          onClick={() => navigate(-1)}
          style={{
            color: '#176B36',
            fontSize: '24px',
            fontWeight: '600',
            background: 'transparent',
            border: 'none',
            cursor: 'pointer'
          }}
        >
          ← {t.back}
        </button>

        <h1>♡ KPOP WORLD</h1>

        <button onClick={handleLogout}>
          {t.logout}
        </button>
      </header>

      <main className="profile-container">
        <h2>{t.myProfile}</h2>
        <p>{t.welcome}</p>

        <div className="profile-card">
          <div className="profile-avatar">
            {avatarUrl ? (
              <img
                src={avatarUrl}
                alt={t.profileAlt}
                className="profile-photo"
              />
            ) : (
              '♡'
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

          <h3>{profile.firstName} {profile.lastName}</h3>
          <p>{t.fan}</p>

          <div className="profile-username">
            <span>{t.username}</span>
            <strong>
              {usernameLoading ? t.loading : username || t.notAvailable}
            </strong>
          </div>

          {editing ? (
            <form className="profile-edit-form" onSubmit={handleSave}>
              <label>{t.username}</label>
              <input
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder={t.chooseUsername}
                minLength="3"
                maxLength="20"
                required
              />
              <small>{t.usernameRules}</small>

              <label>{t.firstName}</label>
              <input
                name="firstName"
                value={profile.firstName}
                onChange={handleChange}
                required
              />

              <label>{t.lastName}</label>
              <input
                name="lastName"
                value={profile.lastName}
                onChange={handleChange}
                required
              />

              <label>{t.favouriteGroups}</label>
              <input
                name="favouriteGroups"
                placeholder={t.groupsPlaceholder}
                value={profile.favouriteGroups}
                onChange={handleChange}
              />

              <label>{t.favouriteArtists}</label>
              <input
                name="favouriteArtists"
                placeholder={t.artistsPlaceholder}
                value={profile.favouriteArtists}
                onChange={handleChange}
              />

              <label>{t.aboutMe}</label>
              <textarea
                name="bio"
                placeholder={t.bioPlaceholder}
                value={profile.bio}
                onChange={handleChange}
                rows="4"
              />

              {message && <p role="status">{message}</p>}

              <button
                type="submit"
                className="edit-profile"
                disabled={saving || usernameLoading}
              >
                {saving ? t.saving : t.save}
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
            </form>
          ) : (
            <>
              <div className="profile-details">
                <div>
                  <strong>{t.age}</strong>
                  <p>{age}</p>
                </div>

                <div>
                  <strong>{t.favouriteGroups}</strong>
                  <p>{profile.favouriteGroups || t.notAdded}</p>
                </div>

                <div>
                  <strong>{t.favouriteArtists}</strong>
                  <p>{profile.favouriteArtists || t.notAdded}</p>
                </div>

                <div>
                  <strong>{t.aboutMe}</strong>
                  <p>{profile.bio || t.tellAbout}</p>
                </div>
              </div>

              {message && <p role="status">{message}</p>}

              <button
                className="edit-profile"
                onClick={() => setEditing(true)}
              >
                {t.edit}
              </button>
            </>
          )}
        </div>
      </main>
    </div>
  )
}

export default Profile
