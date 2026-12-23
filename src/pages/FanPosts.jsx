import { useCallback, useEffect, useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { supabase } from '../supabaseClient'
import './FanPosts.css'

const translations = {
  az: {
    back: 'Geri',
    communityBadge: 'KPOP DÜNYASI İCMASI',
    title: 'PAYLAŞIMLARINI ET',
    subtitle: 'Fan icmanı, fikirlərini, şəkillərini və K-pop mahnılarını dünya ilə bölüş.',
    searchGroupPlaceholder: 'Qrup adını yaz (məsələn: BTS, BLACKPINK, STRAYKIDS)...',
    clearGroupSearch: 'Axtarışı təmizlə',
    allPosts: 'Bütün paylaşımlar',
    myPosts: 'Mənim paylaşımlarım',
    groupNameFilterPlaceholder: 'Qrupun adını yaz və axtar...',
    clearSelectedGroups: 'Təmizlə',
    create: 'Yeni paylaşım',
    searchInFormPlaceholder: 'Qrup axtar...',
    chooseGroup: 'Fan qrupunu seç',
    content: 'Nə paylaşmaq istəyirsən?',
    image: 'Şəkil əlavə et',
    publish: 'Paylaş',
    update: 'Yadda saxla',
    cancel: 'Ləğv et',
    likes: 'Bəyənmə',
    comments: 'Şərhlər',
    writeComment: 'Şərh yaz...',
    send: 'Göndər',
    edit: 'Redaktə et',
    delete: 'Sil',
    confirmDelete: 'Bu paylaşımı silmək istəyirsən?',
    empty: 'Hələ heç bir paylaşım yoxdur.',
    noGroups: 'Paylaşım etmək üçün əvvəlcə bir fan qrupuna qoşul.',
    login: 'Paylaşımları görmək üçün hesabına daxil ol.',
    loading: 'Yüklənir...',
    error: 'Xəta baş verdi.',
    success: 'Paylaşım uğurla paylaşıldı!',
    updated: 'Paylaşım yeniləndi!',
    deleted: 'Paylaşım silindi!',
    imageError: 'Şəkil yüklənmədi. Yenidən yoxla.',
    sizeError: 'Şəkil 5 MB-dan kiçik olmalıdır.',
    currentImage: 'Cari şəkil',
    defaultFan: 'K-pop Fan',
    groupRequired: 'Zəhmət olmasa fan qrupu seç.',
    contentRequired: 'Mətn və ya şəkil əlavə et.',
    removeImage: 'Şəkli sil',
    noComments: 'Hələ şərh yoxdur.',
    group: 'Qrup',
    deleteComment: 'Şərhi sil',
    commentError: 'Şərh boş ola bilməz.'
  },
  en: {
    back: 'Back',
    communityBadge: 'KPOP WORLD COMMUNITY',
    title: 'SHARE YOUR POSTS',
    subtitle: 'Share your fan community, thoughts, photos and K-pop songs with the world.',
    searchGroupPlaceholder: 'Type group name (e.g. BTS, BLACKPINK, STRAYKIDS)...',
    clearGroupSearch: 'Clear search',
    allPosts: 'All Posts',
    myPosts: 'My Posts',
    groupNameFilterPlaceholder: 'Type group name and search...',
    clearSelectedGroups: 'Clear',
    create: 'Create Post',
    searchInFormPlaceholder: 'Search group...',
    chooseGroup: 'Choose a fan group',
    content: 'What would you like to share?',
    image: 'Add Image',
    publish: 'Publish',
    update: 'Save Changes',
    cancel: 'Cancel',
    likes: 'Likes',
    comments: 'Comments',
    writeComment: 'Write a comment...',
    send: 'Send',
    edit: 'Edit',
    delete: 'Delete',
    confirmDelete: 'Are you sure you want to delete this post?',
    empty: 'There are no posts yet.',
    noGroups: 'Join a fan group before creating a post.',
    login: 'Please log in to view posts.',
    loading: 'Loading...',
    error: 'Something went wrong.',
    success: 'Post published successfully!',
    updated: 'Post updated!',
    deleted: 'Post deleted!',
    imageError: 'Image upload failed. Please try again.',
    sizeError: 'Image must be smaller than 5 MB.',
    currentImage: 'Current image',
    defaultFan: 'K-pop Fan',
    groupRequired: 'Please choose a fan group.',
    contentRequired: 'Please add text or an image.',
    removeImage: 'Remove image',
    noComments: 'No comments yet.',
    group: 'Group',
    deleteComment: 'Delete comment',
    commentError: 'Comment cannot be empty.'
  },
  ko: {
    back: '뒤로',
    communityBadge: 'KPOP 월드 커뮤니티',
    title: '게시물 공유',
    subtitle: '팬 커뮤니티, 생각, 사진과 K-pop 노래를 세계와 공유하세요.',
    searchGroupPlaceholder: '그룹 이름 입력 (예: BTS, BLACKPINK, STRAYKIDS)...',
    clearGroupSearch: '검색 지우기',
    allPosts: '모든 게시물',
    myPosts: '내 게시물',
    groupNameFilterPlaceholder: '그룹 이름을 입력하고 검색...',
    clearSelectedGroups: '지우기',
    create: '게시물 작성',
    searchInFormPlaceholder: '그룹 검색...',
    chooseGroup: '팬 그룹 선택',
    content: '무엇을 공유하고 싶으세요?',
    image: '사진 추가',
    publish: '게시',
    update: '저장',
    cancel: '취소',
    likes: '좋아요',
    comments: '댓글',
    writeComment: '댓글 작성...',
    send: '보내기',
    edit: '수정',
    delete: '삭제',
    confirmDelete: '게시물을 삭제하시겠습니까?',
    empty: '아직 게시물이 없습니다.',
    noGroups: '게시물을 작성하려면 팬 그룹에 가입하세요.',
    login: '로그인해 주세요.',
    loading: '불러오는 중...',
    error: '오류가 발생했습니다.',
    success: '게시물이 게시되었습니다!',
    updated: '게시물이 수정되었습니다!',
    deleted: '게시물이 삭제되었습니다!',
    imageError: '사진 업로드에 실패했습니다.',
    sizeError: '이미지는 5 MB 미만이어야 합니다.',
    currentImage: '현재 이미지',
    defaultFan: 'K-pop 팬',
    groupRequired: '팬 그룹을 선택하세요.',
    contentRequired: '텍스트나 사진을 추가하세요.',
    removeImage: '사진 삭제',
    noComments: '아직 댓글이 없습니다.',
    group: '그룹',
    deleteComment: '댓글 삭제',
    commentError: '댓글을 입력하세요.'
  },
  es: {
    back: 'Atrás',
    communityBadge: 'COMUNIDAD KPOP WORLD',
    title: 'COMPARTE TUS PUBLICACIONES',
    subtitle: 'Comparte tu comunidad fan, ideas, fotos y canciones de K-pop con el mundo.',
    searchGroupPlaceholder: 'Escribe el nombre del grupo (ej. BTS, BLACKPINK)...',
    clearGroupSearch: 'Borrar búsqueda',
    allPosts: 'Todas las publicaciones',
    myPosts: 'Mis publicaciones',
    groupNameFilterPlaceholder: 'Escribe el nombre del grupo y busca...',
    clearSelectedGroups: 'Limpiar',
    create: 'Crear publicación',
    searchInFormPlaceholder: 'Buscar grupo...',
    chooseGroup: 'Elige un grupo de fans',
    content: '¿Qué quieres compartir?',
    image: 'Añadir imagen',
    publish: 'Publicar',
    update: 'Guardar cambios',
    cancel: 'Cancelar',
    likes: 'Me gusta',
    comments: 'Comentarios',
    writeComment: 'Escribe un comentario...',
    send: 'Enviar',
    edit: 'Editar',
    delete: 'Eliminar',
    confirmDelete: '¿Quieres eliminar esta publicación?',
    empty: 'Todavía no hay publicaciones.',
    noGroups: 'Únete a un grupo antes de publicar.',
    login: 'Inicia sesión para ver las publicaciones.',
    loading: 'Cargando...',
    error: 'Ha ocurrido un error.',
    success: '¡Publicación creada!',
    updated: '¡Publicación actualizada!',
    deleted: '¡Publicación eliminada!',
    imageError: 'No se pudo subir la imagen.',
    sizeError: 'La imagen debe pesar menos de 5 MB.',
    currentImage: 'Imagen actual',
    defaultFan: 'Fan de K-pop',
    groupRequired: 'Elige un grupo.',
    contentRequired: 'Añade texto o una imagen.',
    removeImage: 'Eliminar imagen',
    noComments: 'Todavía no hay comentarios.',
    group: 'Grupo',
    deleteComment: 'Eliminar comentario',
    commentError: 'El comentario no puede estar vacío.'
  },
  ru: {
    back: 'Назад',
    communityBadge: 'СООБЩЕСТВО KPOP WORLD',
    title: 'ДЕЛИСЬ ПУБЛИКАЦИЯМИ',
    subtitle: 'Делись фан-сообществом, мыслями, фото и песнями K-pop со всем миром.',
    searchGroupPlaceholder: 'Введите название группы (например: BTS, BLACKPINK)...',
    clearGroupSearch: 'Очистить поиск',
    allPosts: 'Все публикации',
    myPosts: 'Мои публикации',
    groupNameFilterPlaceholder: 'Введите название группы и найдите...',
    clearSelectedGroups: 'Очистить',
    create: 'Создать публикацию',
    searchInFormPlaceholder: 'Поиск группы...',
    chooseGroup: 'Выбери фан-группу',
    content: 'Чем хочешь поделиться?',
    image: 'Добавить фото',
    publish: 'Опубликовать',
    update: 'Сохранить',
    cancel: 'Отмена',
    likes: 'Нравится',
    comments: 'Комментарии',
    writeComment: 'Написать комментарий...',
    send: 'Отправить',
    edit: 'Изменить',
    delete: 'Удалить',
    confirmDelete: 'Удалить эту публикацию?',
    empty: 'Публикаций пока нет.',
    noGroups: 'Сначала вступи в фан-группу.',
    login: 'Войди в аккаунт.',
    loading: 'Загрузка...',
    error: 'Произошла ошибка.',
    success: 'Публикация создана!',
    updated: 'Публикация обновлена!',
    deleted: 'Публикация удалена!',
    imageError: 'Не удалось загрузить изображение.',
    sizeError: 'Размер изображения должен быть меньше 5 МБ.',
    currentImage: 'Текущее изображение',
    defaultFan: 'K-pop фанат',
    groupRequired: 'Выбери фан-группу.',
    contentRequired: 'Добавь текст или изображение.',
    removeImage: 'Удалить фото',
    noComments: 'Комментариев пока нет.',
    group: 'Группа',
    deleteComment: 'Удалить комментарий',
    commentError: 'Комментарий не может быть пустым.'
  }
}

function ColumnOrnateFlower({ variantClass = '' }) {
  const [manualSpinDeg, setManualSpinDeg] = useState(0)

  const handleInteractSpin = () => {
    setManualSpinDeg((prev) => prev + 72)
  }

  return (
    <div
      className={`posts-flower-column-item ${variantClass}`}
      onMouseEnter={handleInteractSpin}
      onClick={handleInteractSpin}
      title="Fırlat"
    >
      <div
        className="posts-flower-manual-rotator"
        style={{ transform: `rotate(${manualSpinDeg}deg)` }}
      >
        <svg
          viewBox="0 0 140 140"
          className="posts-five-petal-svg"
          aria-hidden="true"
        >
          <g transform="translate(70, 70)">
            <g transform="rotate(0)">
              <path d="M0 -8 C14 -20, 22 -48, 0 -62 C-22 -48, -14 -20, 0 -8 Z" />
              <line x1="0" y1="-12" x2="0" y2="-50" stroke="#e9f7ee" strokeWidth="2" strokeLinecap="round" />
            </g>
            <g transform="rotate(72)">
              <path d="M0 -8 C14 -20, 22 -48, 0 -62 C-22 -48, -14 -20, 0 -8 Z" />
              <line x1="0" y1="-12" x2="0" y2="-50" stroke="#e9f7ee" strokeWidth="2" strokeLinecap="round" />
            </g>
            <g transform="rotate(144)">
              <path d="M0 -8 C14 -20, 22 -48, 0 -62 C-22 -48, -14 -20, 0 -8 Z" />
              <line x1="0" y1="-12" x2="0" y2="-50" stroke="#e9f7ee" strokeWidth="2" strokeLinecap="round" />
            </g>
            <g transform="rotate(216)">
              <path d="M0 -8 C14 -20, 22 -48, 0 -62 C-22 -48, -14 -20, 0 -8 Z" />
              <line x1="0" y1="-12" x2="0" y2="-50" stroke="#e9f7ee" strokeWidth="2" strokeLinecap="round" />
            </g>
            <g transform="rotate(288)">
              <path d="M0 -8 C14 -20, 22 -48, 0 -62 C-22 -48, -14 -20, 0 -8 Z" />
              <line x1="0" y1="-12" x2="0" y2="-50" stroke="#e9f7ee" strokeWidth="2" strokeLinecap="round" />
            </g>
            <circle cx="0" cy="0" r="14" />
            <circle cx="0" cy="0" r="6" fill="#d9f2e3" />
          </g>
        </svg>
      </div>
    </div>
  )
}

function FanPosts() {
  const navigate = useNavigate()
  const location = useLocation()
  const [user, setUser] = useState(null)
  const [groups, setGroups] = useState([])
  const [allGroups, setAllGroups] = useState([])
  const [posts, setPosts] = useState([])
  const [likes, setLikes] = useState([])
  const [comments, setComments] = useState([])
  const [authorNames, setAuthorNames] = useState({})
  const [language, setLanguage] = useState('az')

  const [groupSearchQuery, setGroupSearchQuery] = useState('')
  const [postScope, setPostScope] = useState('all')
  const [customGroupInput, setCustomGroupInput] = useState('')

  const [formGroupSearch, setFormGroupSearch] = useState('')
  const [formGroupId, setFormGroupId] = useState('')

  const [showForm, setShowForm] = useState(false)
  const [editingPost, setEditingPost] = useState(null)
  const [postText, setPostText] = useState('')
  const [selectedImage, setSelectedImage] = useState(null)
  const [existingImage, setExistingImage] = useState(null)
  const [removeExistingImage, setRemoveExistingImage] = useState(false)

  const [commentInputs, setCommentInputs] = useState({})
  const [expandedComments, setExpandedComments] = useState({})

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const t = translations[language] || translations.az

  const showTempMessage = useCallback((text) => {
    setError('')
    setMessage(text)
  }, [])

  const showTempError = useCallback((text) => {
    setMessage('')
    setError(text)
  }, [])

  useEffect(() => {
    if (!message) return
    const timer = setTimeout(() => {
      setMessage('')
    }, 2000)
    return () => clearTimeout(timer)
  }, [message])

  useEffect(() => {
    if (!error) return
    const timer = setTimeout(() => {
      setError('')
    }, 2000)
    return () => clearTimeout(timer)
  }, [error])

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
    })

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => setUser(session?.user || null)
    )

    return () => {
      window.removeEventListener('storage', syncLang)
      clearInterval(interval)
      listener.subscription.unsubscribe()
    }
  }, [])

  const loadData = useCallback(async (silent = false) => {
    if (!user) {
      setLoading(false)
      return
    }

    if (!silent) {
      setLoading(true)
    }
    setError('')

    try {
      const { data: memberships, error: membershipError } = await supabase
        .from('fan_group_members')
        .select('group_id')
        .eq('user_id', user.id)

      if (membershipError) throw membershipError

      const { data: ownedGroups, error: ownedError } = await supabase
        .from('fan_groups')
        .select('id, name, created_by')
        .eq('created_by', user.id)

      if (ownedError) throw ownedError

      const groupIds = [
        ...new Set([
          ...(memberships || []).map((item) => item.group_id),
          ...(ownedGroups || []).map((item) => item.id)
        ])
      ]

      let groupData = []

      if (groupIds.length > 0) {
        const { data, error: groupError } = await supabase
          .from('fan_groups')
          .select('id, name, created_by')
          .in('id', groupIds)

        if (groupError) throw groupError
        groupData = data || []
      }

      setGroups(groupData)

      const { data: publicGroups, error: publicGroupsError } = await supabase
        .from('fan_groups')
        .select('id, name, created_by')
        .eq('is_private', false)

      if (publicGroupsError) throw publicGroupsError

      const allGroupData = [
        ...new Map(
          [...(publicGroups || []), ...groupData].map((group) => [group.id, group])
        ).values()
      ]

      setAllGroups(allGroupData)

      const { data: postData, error: postError } = await supabase
        .from('fan_posts')
        .select('*')
        .order('created_at', { ascending: false })

      if (postError) throw postError

      const postIds = (postData || []).map((post) => post.id)

      const [likeResult, commentResult] = await Promise.all([
        postIds.length
          ? supabase.from('fan_post_likes').select('*').in('post_id', postIds)
          : Promise.resolve({ data: [], error: null }),
        postIds.length
          ? supabase.from('fan_post_comments').select('*').in('post_id', postIds).order('created_at')
          : Promise.resolve({ data: [], error: null })
      ])

      if (likeResult.error) throw likeResult.error
      if (commentResult.error) throw commentResult.error

      const authorIds = [
        ...new Set([
          ...(postData || []).map((post) => post.user_id),
          ...(commentResult.data || []).map((comment) => comment.user_id)
        ].filter(Boolean))
      ]

      if (authorIds.length > 0) {
        const { data: profileData, error: profileError } = await supabase
          .from('profiles')
          .select('auth_user_id, username')
          .in('auth_user_id', authorIds)

        if (profileError) throw profileError

        const names = {}
        ;(profileData || []).forEach((profile) => {
          names[profile.auth_user_id] = profile.username
        })

        setAuthorNames((prev) => ({ ...prev, ...names }))
      } else {
        setAuthorNames({})
      }

      const postsWithImages = await Promise.all(
        (postData || []).map(async (post) => {
          if (!post.image_url) return { ...post, imageDisplayUrl: null }

          const { data } = await supabase.storage
            .from('fan-post-images')
            .createSignedUrl(post.image_url, 3600)

          return {
            ...post,
            imageDisplayUrl: data?.signedUrl || null
          }
        })
      )

      setPosts(postsWithImages)
      setLikes(likeResult.data || [])
      setComments(commentResult.data || [])
    } catch (loadError) {
      showTempError(loadError.message || t.error)
    } finally {
      if (!silent) {
        setLoading(false)
      }
    }
  }, [user, t.error, showTempError])

  useEffect(() => {
    if (user) {
      loadData()
    } else {
      setGroups([])
      setPosts([])
      setLikes([])
      setComments([])
      setAuthorNames({})
      setLoading(false)
    }
  }, [user, loadData])

  const filteredGroupsInForm = useMemo(() => {
    const q = formGroupSearch.trim().toLowerCase()
    if (!q) return groups
    return groups.filter((g) => (g.name || '').toLowerCase().includes(q))
  }, [groups, formGroupSearch])

  const resetForm = () => {
    setShowForm(false)
    setEditingPost(null)
    setPostText('')
    setSelectedImage(null)
    setExistingImage(null)
    setRemoveExistingImage(false)
    setFormGroupSearch('')
    setError('')
  }

  const openCreateForm = () => {
    setEditingPost(null)
    setPostText('')
    setSelectedImage(null)
    setExistingImage(null)
    setRemoveExistingImage(false)
    setFormGroupSearch('')
    setFormGroupId('')
    setShowForm(true)
    setMessage('')
    setError('')
  }

  const openEditForm = (post) => {
    setEditingPost(post)
    setPostText(post.content || '')
    setExistingImage(post.image_url || null)
    setSelectedImage(null)
    setRemoveExistingImage(false)
    setFormGroupSearch('')
    setFormGroupId(post.group_id)
    setShowForm(true)
    setMessage('')
    setError('')
  }

  const handleImageChange = (event) => {
    const file = event.target.files?.[0]
    if (!file) return

    if (!file.type.startsWith('image/')) {
      showTempError(t.imageError)
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      showTempError(t.sizeError)
      return
    }

    setSelectedImage(file)
    setRemoveExistingImage(false)
    setError('')
  }

  const savePost = async (event) => {
    event.preventDefault()
    setMessage('')
    setError('')

    if (!user) {
      showTempError(t.login)
      return
    }

    const groupId = editingPost?.group_id || formGroupId
    if (!groupId) {
      showTempError(t.groupRequired)
      return
    }

    const hasImage = Boolean(selectedImage || (existingImage && !removeExistingImage))
    if (!postText.trim() && !hasImage) {
      showTempError(t.contentRequired)
      return
    }

    setSaving(true)

    try {
      const postId = editingPost?.id || crypto.randomUUID()
      const trimmedText = postText.trim() || null
      let imagePath = editingPost?.image_url || null
      let uploadedPath = null

      if (selectedImage) {
        const extension = selectedImage.name.split('.').pop()?.toLowerCase() || 'jpg'
        const path = `${user.id}/${postId}/${crypto.randomUUID()}.${extension}`

        const { error: uploadError } = await supabase.storage
          .from('fan-post-images')
          .upload(path, selectedImage, {
            contentType: selectedImage.type,
            upsert: false
          })

        if (uploadError) throw uploadError

        uploadedPath = path
        imagePath = path
      }

      if (removeExistingImage && !selectedImage) {
        imagePath = null
      }

      if (editingPost) {
        const { error: updateError } = await supabase
          .from('fan_posts')
          .update({
            content: trimmedText,
            image_url: imagePath,
            updated_at: new Date().toISOString()
          })
          .eq('id', editingPost.id)
          .eq('user_id', user.id)

        if (updateError) {
          if (uploadedPath) {
            await supabase.storage.from('fan-post-images').remove([uploadedPath])
          }
          throw updateError
        }

        const oldImagesToRemove = []
        if (removeExistingImage && editingPost.image_url) {
          oldImagesToRemove.push(editingPost.image_url)
        }
        if (selectedImage && editingPost.image_url) {
          oldImagesToRemove.push(editingPost.image_url)
        }
        if (oldImagesToRemove.length > 0) {
          supabase.storage.from('fan-post-images').remove(oldImagesToRemove).catch(() => {})
        }

        resetForm()
        showTempMessage(t.updated)
        setPosts((prev) =>
          prev.map((item) =>
            item.id === editingPost.id
              ? {
                  ...item,
                  content: trimmedText,
                  image_url: imagePath,
                  imageDisplayUrl: selectedImage
                    ? URL.createObjectURL(selectedImage)
                    : imagePath
                      ? item.imageDisplayUrl
                      : null
                }
              : item
          )
        )
        loadData(true)
      } else {
        const { error: insertError } = await supabase
          .from('fan_posts')
          .insert({
            id: postId,
            group_id: groupId,
            user_id: user.id,
            content: trimmedText,
            image_url: imagePath
          })

        if (insertError) {
          if (uploadedPath) {
            await supabase.storage.from('fan-post-images').remove([uploadedPath])
          }
          throw insertError
        }

        const previewUrl = selectedImage ? URL.createObjectURL(selectedImage) : null
        const optimisticPost = {
          id: postId,
          group_id: groupId,
          user_id: user.id,
          content: trimmedText,
          image_url: imagePath,
          imageDisplayUrl: previewUrl,
          created_at: new Date().toISOString()
        }

        resetForm()
        showTempMessage(t.success)
        setPosts((prev) => [optimisticPost, ...prev])
        loadData(true)
      }
    } catch (saveError) {
      showTempError(saveError.message || t.error)
    } finally {
      setSaving(false)
    }
  }

  const deletePost = async (post) => {
    if (post.user_id !== user?.id) return
    if (!window.confirm(t.confirmDelete)) return

    setMessage('')
    setError('')

    const prevPosts = posts
    setPosts((current) => current.filter((item) => item.id !== post.id))
    showTempMessage(t.deleted)

    if (post.image_url) {
      supabase.storage
        .from('fan-post-images')
        .remove([post.image_url])
        .catch(() => {})
    }

    const { error: deleteError } = await supabase
      .from('fan_posts')
      .delete()
      .eq('id', post.id)
      .eq('user_id', user.id)

    if (deleteError) {
      setPosts(prevPosts)
      showTempError(deleteError.message)
      return
    }

    loadData(true)
  }

  const toggleLike = async (post) => {
    const existingLike = likes.find(
      (like) => like.post_id === post.id && like.user_id === user.id
    )

    setError('')

    if (existingLike) {
      setLikes((prev) => prev.filter((item) => item.id !== existingLike.id))
      const { error: deleteError } = await supabase
        .from('fan_post_likes')
        .delete()
        .eq('id', existingLike.id)
        .eq('user_id', user.id)

      if (deleteError) {
        showTempError(deleteError.message)
        loadData(true)
      }
    } else {
      const tempId = `temp-like-${Date.now()}`
      setLikes((prev) => [...prev, { id: tempId, post_id: post.id, user_id: user.id }])
      const { error: insertError } = await supabase
        .from('fan_post_likes')
        .insert({
          post_id: post.id,
          user_id: user.id
        })

      if (insertError) {
        showTempError(insertError.message)
        loadData(true)
      } else {
        loadData(true)
      }
    }
  }

  const addComment = async (postId) => {
    const content = (commentInputs[postId] || '').trim()

    if (!content) {
      showTempError(t.commentError)
      return
    }

    setCommentInputs((previous) => ({ ...previous, [postId]: '' }))
    setError('')

    const tempComment = {
      id: `temp-c-${Date.now()}`,
      post_id: postId,
      user_id: user.id,
      content,
      created_at: new Date().toISOString()
    }
    setComments((prev) => [...prev, tempComment])

    const { error: insertError } = await supabase
      .from('fan_post_comments')
      .insert({
        post_id: postId,
        user_id: user.id,
        content
      })

    if (insertError) {
      showTempError(insertError.message)
      loadData(true)
      return
    }

    loadData(true)
  }

  const deleteComment = async (comment) => {
    if (comment.user_id !== user?.id) return

    setComments((prev) => prev.filter((item) => item.id !== comment.id))

    const { error: deleteError } = await supabase
      .from('fan_post_comments')
      .delete()
      .eq('id', comment.id)
      .eq('user_id', user.id)

    if (deleteError) {
      showTempError(deleteError.message)
      loadData(true)
    }
  }

  const visiblePosts = useMemo(() => {
    let baseList = posts

    if (postScope === 'mine') {
      baseList = posts.filter((post) => post.user_id === user?.id)

      if (customGroupInput.trim()) {
        const typedMine = customGroupInput.trim().toLowerCase()
        baseList = baseList.filter((post) => {
          const g = allGroups.find((item) => item.id === post.group_id)
          return (g?.name || '').toLowerCase().includes(typedMine)
        })
      }
    }

    const topQuery = groupSearchQuery.trim().toLowerCase()
    if (topQuery) {
      baseList = baseList.filter((post) => {
        const g = allGroups.find((item) => item.id === post.group_id)
        return (g?.name || '').toLowerCase().includes(topQuery)
      })
    }

    return baseList
  }, [posts, postScope, user, customGroupInput, groupSearchQuery, allGroups])

  useEffect(() => {
    const openPostId = location.state?.openPostId

    if (!openPostId || loading) return

    setPostScope('all')
    setGroupSearchQuery('')
    setCustomGroupInput('')

    const targetPost = visiblePosts.find(
      (post) => String(post.id) === String(openPostId)
    )

    if (!targetPost) return

    if (location.state?.expandComments) {
      setExpandedComments((previous) => ({
        ...previous,
        [openPostId]: true
      }))
    }

    const postElement = document.getElementById(`fan-post-${openPostId}`)

    if (postElement) {
      postElement.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
      })

      navigate(location.pathname, {
        replace: true,
        state: null
      })
    }
  }, [location.state, location.pathname, loading, visiblePosts, navigate])

  return (
    <main className="fan-posts-page">
      <aside className="posts-flowers-column posts-flowers-left" aria-hidden="true">
        <ColumnOrnateFlower variantClass="flower-anim-1" />
        <ColumnOrnateFlower variantClass="flower-anim-2" />
        <ColumnOrnateFlower variantClass="flower-anim-3" />
      </aside>

      <div className="fan-posts-center-content">
        <div className="fan-posts-top-bar">
          <button
            type="button"
            className="posts-back-rect-btn"
            onClick={() => navigate(-1)}
          >
            <span className="posts-back-arrow">←</span>
            <span>{t.back}</span>
          </button>
        </div>

        <header className="fan-posts-header">
          <span className="fan-posts-label">{t.communityBadge}</span>
          <h1>{t.title}</h1>
          <p className="fan-posts-subtitle">{t.subtitle}</p>
        </header>

        {!user ? (
          <p className="fan-post-empty">{t.login}</p>
        ) : (
          <>
            {groups.length > 0 && (
              <div className="fan-posts-scope-panel">
                <div className="fan-posts-group-search-box">
                  <input
                    type="text"
                    className="fan-posts-group-search-input"
                    placeholder={t.searchGroupPlaceholder}
                    value={groupSearchQuery}
                    onChange={(e) => setGroupSearchQuery(e.target.value)}
                  />
                  {groupSearchQuery && (
                    <button
                      type="button"
                      className="fan-posts-search-clear-btn"
                      aria-label={t.clearGroupSearch}
                      onClick={() => setGroupSearchQuery('')}
                    >
                      ×
                    </button>
                  )}
                </div>

                <div className="fan-posts-scope-tabs">
                  <button
                    type="button"
                    className={`fan-scope-tab ${postScope === 'all' ? 'active' : ''}`}
                    onClick={() => setPostScope('all')}
                  >
                    {t.allPosts}
                  </button>

                  <button
                    type="button"
                    className={`fan-scope-tab ${postScope === 'mine' ? 'active' : ''}`}
                    onClick={() => setPostScope('mine')}
                  >
                    {t.myPosts}
                  </button>

                  <button
                    type="button"
                    className="fan-post-create-button"
                    onClick={openCreateForm}
                  >
                    + {t.create}
                  </button>
                </div>

                {postScope === 'mine' && (
                  <div className="my-posts-input-row">
                    <input
                      type="text"
                      className="my-posts-group-input"
                      placeholder={t.groupNameFilterPlaceholder}
                      value={customGroupInput}
                      onChange={(e) => setCustomGroupInput(e.target.value)}
                    />

                    {customGroupInput && (
                      <button
                        type="button"
                        className="my-posts-clear-btn"
                        onClick={() => setCustomGroupInput('')}
                      >
                        {t.clearSelectedGroups}
                      </button>
                    )}
                  </div>
                )}
              </div>
            )}

            {showForm && (
              <form className="fan-post-form" onSubmit={savePost} noValidate>
                <h2>{editingPost ? t.edit : t.create}</h2>

                {!editingPost && (
                  <div className="fan-post-form-group-picker">
                    <span>{t.chooseGroup}</span>
                    <input
                      type="text"
                      className="fan-post-mini-search"
                      placeholder={t.searchInFormPlaceholder}
                      value={formGroupSearch}
                      onChange={(e) => setFormGroupSearch(e.target.value)}
                    />
                    <select
                      value={formGroupId}
                      onChange={(event) => {
                        setFormGroupId(event.target.value)
                        if (error) setError('')
                      }}
                    >
                      <option value="">-- {t.chooseGroup} --</option>
                      {filteredGroupsInForm.map((group) => (
                        <option key={group.id} value={group.id}>
                          {group.name}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <textarea
                  value={postText}
                  onChange={(event) => {
                    setPostText(event.target.value)
                    if (error) setError('')
                  }}
                  placeholder={t.content}
                  rows="5"
                />

                {existingImage && !removeExistingImage && !selectedImage && (
                  <div className="fan-post-existing-image">
                    <span>{t.currentImage}</span>
                    <button
                      type="button"
                      onClick={() => setRemoveExistingImage(true)}
                    >
                      {t.removeImage}
                    </button>
                  </div>
                )}

                {selectedImage && (
                  <p className="fan-post-selected-file">
                    {selectedImage.name}
                    <button type="button" onClick={() => setSelectedImage(null)}>
                      ×
                    </button>
                  </p>
                )}

                <label className="fan-post-image-picker">
                  <span>＋ {t.image}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                  />
                </label>

                <div className="fan-post-form-actions">
                  <button type="submit" disabled={saving}>
                    {saving ? '...' : editingPost ? t.update : t.publish}
                  </button>
                  <button type="button" className="fan-post-cancel" onClick={resetForm}>
                    {t.cancel}
                  </button>
                </div>
              </form>
            )}

            {message && <div className="fan-post-message">{message}</div>}
            {error && <div className="fan-post-error">{error}</div>}

            {loading ? (
              <p className="fan-post-empty">{t.loading}</p>
            ) : groups.length === 0 ? (
              <p className="fan-post-empty">{t.noGroups}</p>
            ) : visiblePosts.length === 0 ? (
              <p className="fan-post-empty">{t.empty}</p>
            ) : (
              <section className="fan-post-feed">
                {visiblePosts.map((post) => {
                  const group = allGroups.find((item) => item.id === post.group_id)
                  const postLikes = likes.filter((like) => like.post_id === post.id)
                  const postComments = comments.filter((comment) => comment.post_id === post.id)
                  const liked = postLikes.some((like) => like.user_id === user.id)
                  const ownPost = post.user_id === user.id
                  const postOwner = authorNames[post.user_id] || t.defaultFan

                  return (
                    <article className="fan-post-card" key={post.id} id={`fan-post-${post.id}`}>
                      <div className="fan-post-card-header">
                        <div className="fan-post-avatar">♡</div>
                        <div className="fan-post-author">
                          <strong>{postOwner}</strong>
                          <span>{group?.name || t.group}</span>
                          <small>{new Date(post.created_at).toLocaleString()}</small>
                        </div>

                        {ownPost && (
                          <div className="fan-post-owner-actions">
                            <button onClick={() => openEditForm(post)}>{t.edit}</button>
                            <button onClick={() => deletePost(post)}>{t.delete}</button>
                          </div>
                        )}
                      </div>

                      {post.content && <p className="fan-post-content">{post.content}</p>}

                      {post.imageDisplayUrl && (
                        <img
                          className="fan-post-image"
                          src={post.imageDisplayUrl}
                          alt="Fan post"
                        />
                      )}

                      <div className="fan-post-actions">
                        <button
                          className={liked ? 'liked' : ''}
                          onClick={() => toggleLike(post)}
                        >
                          {liked ? '♥' : '♡'} {postLikes.length} {t.likes}
                        </button>

                        <button
                          onClick={() => setExpandedComments((previous) => ({
                            ...previous,
                            [post.id]: !previous[post.id]
                          }))}
                        >
                          ◌ {postComments.length} {t.comments}
                        </button>
                      </div>

                      {expandedComments[post.id] && (
                        <div className="fan-post-comments">
                          {postComments.length === 0 ? (
                            <p className="fan-post-no-comments">{t.noComments}</p>
                          ) : (
                            postComments.map((comment) => (
                              <div className="fan-post-comment" key={comment.id}>
                                <div>
                                  <strong>
                                    {authorNames[comment.user_id] || t.defaultFan}
                                  </strong>
                                  <p>{comment.content}</p>
                                  <small>{new Date(comment.created_at).toLocaleString()}</small>
                                </div>

                                {comment.user_id === user.id && (
                                  <button onClick={() => deleteComment(comment)}>
                                    {t.deleteComment}
                                  </button>
                                )}
                              </div>
                            ))
                          )}

                          <div className="fan-post-comment-form">
                            <input
                              value={commentInputs[post.id] || ''}
                              onChange={(event) => setCommentInputs((previous) => ({
                                ...previous,
                                [post.id]: event.target.value
                              }))}
                              placeholder={t.writeComment}
                              onKeyDown={(event) => {
                                if (event.key === 'Enter') {
                                  event.preventDefault()
                                  addComment(post.id)
                                }
                              }}
                            />
                            <button onClick={() => addComment(post.id)}>
                              {t.send}
                            </button>
                          </div>
                        </div>
                      )}
                    </article>
                  )
                })}
              </section>
            )}
          </>
        )}
      </div>

      <aside className="posts-flowers-column posts-flowers-right" aria-hidden="true">
        <ColumnOrnateFlower variantClass="flower-anim-2" />
        <ColumnOrnateFlower variantClass="flower-anim-3" />
        <ColumnOrnateFlower variantClass="flower-anim-1" />
      </aside>
    </main>
  )
}

export default FanPosts


