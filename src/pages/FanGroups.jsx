import { useEffect, useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabaseClient'
import './FanGroups.css'

const translations = {
  en: {
    title: 'Fan Groups',
    subtitle: 'Find your community and connect with K-pop fans.',
    search: 'Search groups...',
    create: 'Create Group',
    createTitle: 'Create a New Group',
    editTitle: 'Edit Group',
    groupName: 'Group name',
    description: 'Description',
    private: 'Make this group private',
    save: 'Create',
    update: 'Save Changes',
    cancel: 'Cancel',
    all: 'All Groups',
    mine: 'My Groups',
    join: 'Join Group',
    joined: 'Joined',
    leave: 'Leave Group',
    public: 'Public',
    privateLabel: 'Private',
    delete: 'Delete Group',
    edit: 'Edit Group',
    members: 'members',
    confirmDelete: 'Are you sure you want to delete this group?',
    confirmLeave: 'Are you sure you want to leave this group?',
    deleted: 'Group deleted successfully!',
    updated: 'Group updated successfully!',
    left: 'You left the group.',
    created: 'Group created successfully!',
    joinedMsg: 'You joined the group!',
    loading: 'Loading...',
    empty: 'No groups found.',
    login: 'Please log in to use Fan Groups.',
    error: 'Something went wrong.',
    owner: 'Group Owner',
    back: 'Back',
    clearSearch: 'Clear search',
    defaultDesc: 'kpopfans',
    noMembersList: 'No member list available yet.',
    fanUser: 'Fan',
    fillRequired: 'Please fill out these fields.'
  },
  az: {
    title: 'Fan Qrupları',
    subtitle: 'Öz icmanı tap və K-pop fanları ilə əlaqə qur.',
    search: 'Qruplarda axtar...',
    create: 'Qrup yarat',
    createTitle: 'Yeni qrup yarat',
    editTitle: 'Qrupu redaktə et',
    groupName: 'Qrupun adı',
    description: 'Təsvir',
    private: 'Bu qrupu gizli et',
    save: 'Yarat',
    update: 'Dəyişiklikləri yadda saxla',
    cancel: 'Ləğv et',
    all: 'Bütün qruplar',
    mine: 'Qruplarım',
    join: 'Qrupa qoşul',
    joined: 'Qoşulmusan',
    leave: 'Qrupdan çıx',
    public: 'Açıq',
    privateLabel: 'Gizli',
    delete: 'Qrupu sil',
    edit: 'Redaktə et',
    members: 'üzv',
    confirmDelete: 'Bu qrupu silmək istədiyinə əminsən?',
    confirmLeave: 'Bu qrupdan çıxmaq istədiyinə əminsən?',
    deleted: 'Qrup uğurla silindi!',
    updated: 'Qrup yeniləndi!',
    left: 'Qrupdan çıxdın.',
    created: 'Qrup uğurla yaradıldı!',
    joinedMsg: 'Qrupa qoşuldunuz!',
    loading: 'Yüklənir...',
    empty: 'Heç bir qrup tapılmadı.',
    login: 'Fan Qruplarından istifadə etmək üçün daxil ol.',
    error: 'Xəta baş verdi.',
    owner: 'Qrupun yaradıcısı',
    back: 'Geri',
    clearSearch: 'Axtarışı təmizlə',
    defaultDesc: 'kpopfans',
    noMembersList: 'Üzv siyahısı hələ görünmür.',
    fanUser: 'Fan',
    fillRequired: 'Zəhmət olmasa bu xanaları doldurun.'
  },
  ko: {
    title: '팬 그룹',
    subtitle: '커뮤니티를 찾고 K-pop 팬들과 연결하세요.',
    search: '그룹 검색...',
    create: '그룹 만들기',
    createTitle: '새 그룹 만들기',
    editTitle: '그룹 수정',
    groupName: '그룹 이름',
    description: '설명',
    private: '비공개 그룹으로 만들기',
    save: '만들기',
    update: '변경 사항 저장',
    cancel: '취소',
    all: '모든 그룹',
    mine: '내 그룹',
    join: '가입하기',
    joined: '가입 완료',
    leave: '그룹 나가기',
    public: '공개',
    privateLabel: '비공개',
    delete: '그룹 삭제',
    edit: '그룹 수정',
    members: '명',
    confirmDelete: '이 그룹을 삭제하시겠습니까?',
    confirmLeave: '그룹에서 나가시겠습니까?',
    deleted: '그룹이 삭제되었습니다!',
    updated: '그룹이 수정되었습니다!',
    left: '그룹에서 나갔습니다.',
    created: '그룹이 생성되었습니다!',
    joinedMsg: '그룹에 가입했습니다!',
    loading: '불러오는 중...',
    empty: '그룹이 없습니다.',
    login: '로그인해 주세요.',
    error: '오류가 발생했습니다.',
    owner: '그룹 관리자',
    back: '뒤로',
    clearSearch: '검색 지우기',
    defaultDesc: 'kpopfans',
    noMembersList: '회원 목록이 없습니다.',
    fanUser: '팬',
    fillRequired: '이 항목들을 입력해 주세요.'
  },
  es: {
    title: 'Grupos de Fans',
    subtitle: 'Encuentra tu comunidad y conecta con fans del K-pop.',
    search: 'Buscar grupos...',
    create: 'Crear grupo',
    createTitle: 'Crear un nuevo grupo',
    editTitle: 'Editar grupo',
    groupName: 'Nombre del grupo',
    description: 'Descripción',
    private: 'Hacer este grupo privado',
    save: 'Crear',
    update: 'Guardar cambios',
    cancel: 'Cancelar',
    all: 'Todos los grupos',
    mine: 'Mis grupos',
    join: 'Unirse',
    joined: 'Unido',
    leave: 'Salir del grupo',
    public: 'Público',
    privateLabel: 'Privado',
    delete: 'Eliminar grupo',
    edit: 'Editar grupo',
    members: 'miembros',
    confirmDelete: '¿Seguro que quieres eliminar este grupo?',
    confirmLeave: '¿Seguro que quieres salir de este grupo?',
    deleted: '¡Grupo eliminado!',
    updated: '¡Grupo actualizado!',
    left: 'Has salido del grupo.',
    created: '¡Grupo creado!',
    joinedMsg: '¡Te has unido al grupo!',
    loading: 'Cargando...',
    empty: 'No se encontraron grupos.',
    login: 'Inicia sesión para continuar.',
    error: 'Ha ocurrido un error.',
    owner: 'Propietario del grupo',
    back: 'Atrás',
    clearSearch: 'Borrar búsqueda',
    defaultDesc: 'kpopfans',
    noMembersList: 'Lista de miembros no disponible.',
    fanUser: 'Fan',
    fillRequired: 'Por favor, completa estos campos.'
  },
  ru: {
    title: 'Фан-группы',
    subtitle: 'Найди своё сообщество и общайся с фанатами K-pop.',
    search: 'Поиск групп...',
    create: 'Создать группу',
    createTitle: 'Создать новую группу',
    editTitle: 'Редактировать группу',
    groupName: 'Название группы',
    description: 'Описание',
    private: 'Сделать группу закрытой',
    save: 'Создать',
    update: 'Сохранить изменения',
    cancel: 'Отмена',
    all: 'Все группы',
    mine: 'Мои группы',
    join: 'Вступить',
    joined: 'Вы участник',
    leave: 'Покинуть группу',
    public: 'Открытая',
    privateLabel: 'Закрытая',
    delete: 'Удалить группу',
    edit: 'Редактировать',
    members: 'участников',
    confirmDelete: 'Вы уверены, что хотите удалить эту группу?',
    confirmLeave: 'Вы уверены, что хотите покинуть эту группу?',
    deleted: 'Группа успешно удалена!',
    updated: 'Группа обновлена!',
    left: 'Вы покинули группу.',
    created: 'Группа создана!',
    joinedMsg: 'Вы вступили в группу!',
    loading: 'Загрузка...',
    empty: 'Группы не найдены.',
    login: 'Пожалуйста, войдите в аккаунт.',
    error: 'Произошла ошибка.',
    owner: 'Создатель группы',
    back: 'Назад',
    clearSearch: 'Очистить поиск',
    defaultDesc: 'kpopfans',
    noMembersList: 'Список участников недоступен.',
    fanUser: 'Фанат',
    fillRequired: 'Пожалуйста, заполните эти поля.'
  }
}

function OrnateFlowerSvg({ className = '' }) {
  return (
    <svg
      viewBox="0 0 140 140"
      className={`ornate-flower-svg ${className}`}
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
  )
}

function FanGroupsTriangleCluster() {
  return (
    <div className="fan-groups-triangle-flowers" aria-label="Flowers">
      <div className="triangle-flower-top">
        <OrnateFlowerSvg className="triangle-flower-item" />
      </div>
      <div className="triangle-flower-bottom-row">
        <OrnateFlowerSvg className="triangle-flower-item" />
        <OrnateFlowerSvg className="triangle-flower-item" />
      </div>
    </div>
  )
}

function FanGroups() {
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [groups, setGroups] = useState([])
  const [myGroups, setMyGroups] = useState([])
  const [memberCounts, setMemberCounts] = useState({})
  const [groupMembersMap, setGroupMembersMap] = useState({})
  const [openMembersGroupId, setOpenMembersGroupId] = useState(null)
  const [loadingMembersGroupId, setLoadingMembersGroupId] = useState(null)

  const [language, setLanguage] = useState('en')
  const [search, setSearch] = useState('')
  const [activeTab, setActiveTab] = useState('all')

  const [showForm, setShowForm] = useState(false)
  const [editingGroup, setEditingGroup] = useState(null)
  const [groupName, setGroupName] = useState('')
  const [description, setDescription] = useState('')
  const [isPrivate, setIsPrivate] = useState(false)

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const t = translations[language] || translations.en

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

    const getUser = async () => {
      const { data, error } = await supabase.auth.getUser()

      if (!error) {
        setUser(data?.user || null)
      } else {
        setLoading(false)
      }
    }

    getUser()

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => setUser(session?.user || null)
    )

    return () => {
      window.removeEventListener('storage', syncLang)
      clearInterval(interval)
      listener.subscription.unsubscribe()
    }
  }, [])

  const loadGroups = useCallback(async () => {
    if (!user) return

    setLoading(true)
    setError('')

    const { data: groupData, error: groupError } = await supabase
      .from('fan_groups')
      .select('*')
      .order('created_at', { ascending: false })

    if (groupError) {
      showTempError(groupError.message)
      setLoading(false)
      return
    }

    const { data: membershipData, error: membershipError } = await supabase
      .from('fan_group_members')
      .select('group_id')
      .eq('user_id', user.id)

    if (membershipError) {
      showTempError(membershipError.message)
      setLoading(false)
      return
    }

    const { data: countData, error: countError } = await supabase.rpc(
      'get_group_member_counts'
    )

    if (countError) {
      showTempError(countError.message)
      setLoading(false)
      return
    }

    const counts = {}
    ;(countData || []).forEach((item) => {
      counts[item.group_id] = Number(item.member_count)
    })

    setGroups(groupData || [])
    setMyGroups(
      (membershipData || []).map((membership) => membership.group_id)
    )
    setMemberCounts(counts)
    setLoading(false)
  }, [user, showTempError])

  useEffect(() => {
    if (user) {
      loadGroups()
    } else {
      setGroups([])
      setMyGroups([])
      setMemberCounts({})
      setGroupMembersMap({})
      setOpenMembersGroupId(null)
      setLoading(false)
    }
  }, [user, loadGroups])

  const toggleMembersList = async (group) => {
    if (openMembersGroupId === group.id) {
      setOpenMembersGroupId(null)
      return
    }

    setOpenMembersGroupId(group.id)

    if (groupMembersMap[group.id]) return

    setLoadingMembersGroupId(group.id)

    try {
      const { data: memberRows, error: memberErr } = await supabase
        .from('fan_group_members')
        .select('user_id, role')
        .eq('group_id', group.id)

      if (memberErr) throw memberErr

      const userIds = [
        ...new Set([
          ...(memberRows || []).map((m) => m.user_id),
          group.created_by
        ].filter(Boolean))
      ]

      let profileNames = {}
      if (userIds.length > 0) {
        const { data: profilesData } = await supabase
          .from('profiles')
          .select('auth_user_id, username')
          .in('auth_user_id', userIds)

        ;(profilesData || []).forEach((p) => {
          if (p.auth_user_id) {
            profileNames[p.auth_user_id] = p.username
          }
        })
      }

      const list = userIds.map((uid) => ({
        user_id: uid,
        username: profileNames[uid] || `${t.fanUser} ${String(uid).slice(0, 6)}`,
        isOwner: uid === group.created_by
      }))

      setGroupMembersMap((prev) => ({
        ...prev,
        [group.id]: list
      }))
    } catch {
      setGroupMembersMap((prev) => ({
        ...prev,
        [group.id]: []
      }))
    } finally {
      setLoadingMembersGroupId(null)
    }
  }

  const resetForm = () => {
    setShowForm(false)
    setEditingGroup(null)
    setGroupName('')
    setDescription('')
    setIsPrivate(false)
    setError('')
  }

  const openCreateForm = () => {
    setEditingGroup(null)
    setGroupName('')
    setDescription('')
    setIsPrivate(false)
    setShowForm(true)
    setMessage('')
    setError('')
  }

  const openEditForm = (group) => {
    setEditingGroup(group)
    setGroupName(group.name || '')
    setDescription(group.description || '')
    setIsPrivate(Boolean(group.is_private))
    setShowForm(true)
    setMessage('')
    setError('')
  }

  const validateRequiredFields = () => {
    if (!groupName.trim() || !description.trim()) {
      showTempError(t.fillRequired)
      return false
    }
    return true
  }

  const createGroup = async (event) => {
    event.preventDefault()
    setMessage('')
    setError('')

    if (!user) {
      showTempError(t.login)
      return
    }

    if (!validateRequiredFields()) {
      return
    }

    setSaving(true)

    const { error: insertError } = await supabase
      .from('fan_groups')
      .insert({
        name: groupName.trim(),
        description: description.trim(),
        is_private: isPrivate,
        created_by: user.id
      })

    if (insertError) {
      showTempError(insertError.message)
    } else {
      resetForm()
      showTempMessage(t.created)
      setActiveTab('mine')
      await loadGroups()
    }

    setSaving(false)
  }

  const updateGroup = async (event) => {
    event.preventDefault()
    setMessage('')
    setError('')

    if (!user || !editingGroup) {
      showTempError(t.error)
      return
    }

    if (!validateRequiredFields()) {
      return
    }

    setSaving(true)

    const { error: updateError } = await supabase
      .from('fan_groups')
      .update({
        name: groupName.trim(),
        description: description.trim(),
        is_private: isPrivate
      })
      .eq('id', editingGroup.id)
      .eq('created_by', user.id)

    if (updateError) {
      showTempError(updateError.message)
    } else {
      resetForm()
      showTempMessage(t.updated)
      await loadGroups()
    }

    setSaving(false)
  }

  const joinGroup = async (groupId) => {
    setMessage('')
    setError('')

    if (!user) {
      showTempError(t.login)
      return
    }

    if (myGroups.includes(groupId)) return

    const { error: joinError } = await supabase
      .from('fan_group_members')
      .insert({
        group_id: groupId,
        user_id: user.id,
        role: 'member'
      })

    if (joinError) {
      showTempError(joinError.message)
      return
    }

    setGroupMembersMap((prev) => {
      const next = { ...prev }
      delete next[groupId]
      return next
    })
    showTempMessage(t.joinedMsg)
    await loadGroups()
  }

  const leaveGroup = async (group) => {
    const isOwner = group.created_by === user?.id

    if (isOwner) return
    if (!myGroups.includes(group.id)) return
    if (!window.confirm(t.confirmLeave)) return

    setMessage('')
    setError('')

    const { error: leaveError } = await supabase
      .from('fan_group_members')
      .delete()
      .eq('group_id', group.id)
      .eq('user_id', user.id)
      .eq('role', 'member')

    if (leaveError) {
      showTempError(leaveError.message)
      return
    }

    setGroupMembersMap((prev) => {
      const next = { ...prev }
      delete next[group.id]
      return next
    })
    showTempMessage(t.left)
    await loadGroups()
  }

  const deleteGroup = async (group) => {
    const isOwner = group.created_by === user?.id

    if (!isOwner) return
    if (!window.confirm(t.confirmDelete)) return

    setMessage('')
    setError('')

    const { error: deleteError } = await supabase
      .from('fan_groups')
      .delete()
      .eq('id', group.id)
      .eq('created_by', user.id)

    if (deleteError) {
      showTempError(deleteError.message)
      return
    }

    showTempMessage(t.deleted)
    await loadGroups()
  }

  const filteredGroups = groups.filter((group) => {
    const name = (group.name || '').toLowerCase()
    const details = (group.description || '').toLowerCase()
    const searchText = search.toLowerCase()

    const matchesSearch =
      name.includes(searchText) || details.includes(searchText)

    const isMine =
      myGroups.includes(group.id) || group.created_by === user?.id

    return matchesSearch && (activeTab === 'all' || isMine)
  })

  return (
    <main className="fan-groups-page">
      <div className="fan-groups-top-nav">
        <button
          type="button"
          className="fan-back-rect-btn"
          onClick={() => navigate(-1)}
        >
          <span className="fan-back-arrow">←</span>
          <span>{t.back}</span>
        </button>

        <FanGroupsTriangleCluster />
      </div>

      <header className="fan-groups-header">
        <h1>{t.title}</h1>
        <p>{t.subtitle}</p>
      </header>

      {!user ? (
        <p className="fan-groups-empty">{t.login}</p>
      ) : (
        <>
          <div className="fan-groups-toolbar">
            <div className="fan-search-wrapper">
              <input
                type="search"
                className="fan-search-input"
                placeholder={t.search}
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
              {search && (
                <button
                  type="button"
                  className="fan-search-clear-btn"
                  aria-label={t.clearSearch}
                  title={t.clearSearch}
                  onClick={() => setSearch('')}
                >
                  ×
                </button>
              )}
            </div>

            <button className="fan-create-main-btn" onClick={openCreateForm}>
              {t.create}
            </button>
          </div>

          {showForm && (
            <form
              className="fan-group-form"
              onSubmit={editingGroup ? updateGroup : createGroup}
              noValidate
            >
              <h2>{editingGroup ? t.editTitle : t.createTitle}</h2>

              <input
                type="text"
                placeholder={t.groupName}
                value={groupName}
                onChange={(event) => {
                  setGroupName(event.target.value)
                  if (error) setError('')
                }}
              />

              <textarea
                placeholder={t.description}
                value={description}
                onChange={(event) => {
                  setDescription(event.target.value)
                  if (error) setError('')
                }}
                rows="4"
              />

              <label className="fan-group-private">
                <input
                  type="checkbox"
                  checked={isPrivate}
                  onChange={(event) => setIsPrivate(event.target.checked)}
                />
                {t.private}
              </label>

              <div className="fan-group-form-actions">
                <button type="submit" disabled={saving}>
                  {saving
                    ? '...'
                    : editingGroup
                      ? t.update
                      : t.save}
                </button>

                <button
                  type="button"
                  className="fan-group-cancel"
                  onClick={resetForm}
                >
                  {t.cancel}
                </button>
              </div>
            </form>
          )}

          {message && <div className="fan-group-message">{message}</div>}
          {error && <div className="fan-group-error">{error}</div>}

          <div className="fan-groups-tabs">
            <button
              className={activeTab === 'all' ? 'active' : ''}
              onClick={() => setActiveTab('all')}
            >
              {t.all}
            </button>

            <button
              className={activeTab === 'mine' ? 'active' : ''}
              onClick={() => setActiveTab('mine')}
            >
              {t.mine}
            </button>
          </div>

          {loading ? (
            <p className="fan-groups-empty">{t.loading}</p>
          ) : filteredGroups.length === 0 ? (
            <p className="fan-groups-empty">{t.empty}</p>
          ) : (
            <div className="fan-groups-grid">
              {filteredGroups.map((group) => {
                const isOwner = group.created_by === user.id
                const joined = myGroups.includes(group.id) || isOwner
                const membersOpen = openMembersGroupId === group.id
                const membersList = groupMembersMap[group.id] || []

                return (
                  <article className="fan-group-card" key={group.id}>
                    <div className="fan-group-card-top">
                      <div className="fan-group-icon">💚</div>

                      <span className="fan-group-visibility">
                        {group.is_private ? t.privateLabel : t.public}
                      </span>
                    </div>

                    <h2>{group.name}</h2>

                    <p className="fan-group-description">
                      {group.description || t.defaultDesc}
                    </p>

                    <button
                      type="button"
                      className="fan-group-member-count-btn"
                      onClick={() => toggleMembersList(group)}
                    >
                      {memberCounts[group.id] ?? 0} {t.members}
                    </button>

                    {membersOpen && (
                      <div className="fan-group-members-popover">
                        {loadingMembersGroupId === group.id ? (
                          <p className="fan-group-members-status">{t.loading}</p>
                        ) : membersList.length === 0 ? (
                          <p className="fan-group-members-status">{t.noMembersList}</p>
                        ) : (
                          <ul className="fan-group-members-list">
                            {membersList.map((m) => (
                              <li key={m.user_id}>
                                <span>@{m.username}</span>
                                {m.isOwner && (
                                  <span className="fan-member-owner-tag">{t.owner}</span>
                                )}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    )}

                    {isOwner && (
                      <p className="fan-group-owner">
                        {t.owner}
                      </p>
                    )}

                    <div className="fan-group-card-actions">
                      {isOwner ? (
                        <>
                          <button
                            className="fan-group-edit"
                            onClick={() => openEditForm(group)}
                          >
                            {t.edit}
                          </button>

                          <button
                            className="fan-group-delete"
                            onClick={() => deleteGroup(group)}
                          >
                            {t.delete}
                          </button>
                        </>
                      ) : joined ? (
                        <>
                          <button disabled>
                            {t.joined}
                          </button>

                          <button
                            className="fan-group-leave"
                            onClick={() => leaveGroup(group)}
                          >
                            {t.leave}
                          </button>
                        </>
                      ) : (
                        <button
                          onClick={() => joinGroup(group.id)}
                          disabled={group.is_private}
                        >
                          {group.is_private ? t.privateLabel : t.join}
                        </button>
                      )}
                    </div>
                  </article>
                )
              })}
            </div>
          )}
        </>
      )}
    </main>
  )
}

export default FanGroups