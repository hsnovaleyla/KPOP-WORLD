import { useEffect, useState } from 'react'
import { Routes, Route, Navigate, useNavigate, Link, useLocation } from 'react-router-dom'
import { supabase } from './supabaseClient'
import Profile from './pages/Profile'
import FanGroups from './pages/FanGroups'
import FanDiscussions from './pages/FanDiscussions'
import FanPosts from './pages/FanPosts'
import Games from './pages/Games'
import PointsBonuses from './pages/PointsBonuses'
import WeeklyWinner from './pages/WeeklyWinner'
import Notifications from './pages/Notifications'
import ConcertTickets from './pages/ConcertTickets'
import SpotifyMusic from './SpotifyMusic'
import FeedbackWidget from './pages/FeedbackWidget'
import './App.css'

const translations = {
  az: {
    home: 'Ana səhifə', groups: 'K-pop qrupları', fanGroups: 'Fan qrupları',
    music: 'Musiqi', services: 'Əlavə xidmətlər', apps: 'Rəsmi tətbiqlər',
    profile: 'Profilim', welcomeLabel: 'SƏNİN K-POP KAİNATIN',
    heroTitle1: 'Sevimli artistlərin.', heroTitle2: 'Sevimli dünyan.',
    heroText: 'K-pop qruplarını kəşf et, musiqidən zövq al, fanlarla ünsiyyət qur və öz K-pop dünyanı yarat.',
    welcome: 'KPOP WORLD-ə xoş gəlmisən!', howEnter: 'Sayta necə daxil olmaq istəyirsən?',
    oldFan: 'Mən artıq fanam', newFan: 'Mən ilk dəfə daxil oluram',
    findFavourites: 'SEVİMLİLƏRİNİ TAP', groupQuestion: 'Hansı K-pop qrupunu sevirsən?',
    groupDescription: 'K-pop-un tarixi, K-pop, artistlər və qruplar haqqında məlumat əldə etmək üçün aşağıdakı axtarışdan istifadə et.',
    searchPlaceholder: 'K-pop qrupu və ya artist axtar...',
    searchNote: 'Axtarış nəticələri Wikipedia-dan əldə edilir.',
    searching: 'Axtarılır...', noResults: 'Uyğun nəticə tapılmadı.',
    searchError: 'Wikipedia məlumatlarını yükləmək mümkün olmadı.',
    readWikipedia: 'Wikipedia-da oxu',
    weverseNote: 'Canlı yayımlar, comeback-lər və K-pop artistlərinin / qruplarının postları üçün Weverse-dən qeydiyyatdan keçin.',
    visitWeverse: 'Weverse-ə keç', community: 'İCMAANI TAP', fanTitle: 'Fan qrupları',
    fanDescription: 'Sevdiyin artistləri və maraqları bölüşən fanlarla tanış ol.',
    joinGroups: 'Fan qruplarına qoşul', joinGroupsDesc: 'Sevimli K-pop artistlərin üçün icmalar tap.',
    discussions: 'Fan müzakirələri', discussionsDesc: 'Fikirlərini bölüş və digər fanlarla söhbət et.',
    sharePosts: 'Paylaşımlarını et', sharePostsDesc: 'Paylaşımlar yarat və K-pop maraqlarını bölüş.',
    badgeStanClub: 'FAN KLUBU', badgeLiveChat: 'CANLI SÖHBƏT', badgeFanFeed: 'FAN LENTİ',
    explore: 'Kəşf et', moreExplore: 'DAHA ÇOX KƏŞF ET',
    servicesTitle: 'Əlavə xidmətlər',
    servicesDescription: 'KPOP WORLD-də daha çox fəaliyyət və imkanlardan yararlan.',
    games: 'K-pop oyunları', gamesDesc: 'Viktorinalar və əyləncəli K-pop oyunları oyna.',
    points: 'Xallar və bonuslar', pointsDesc: 'Xallar topla, nişanlar və mükafatlar qazan.',
    winners: 'Həftənin qalibləri', winnersDesc: 'Həftənin ən aktiv fanlarını kəşf et.',
    notifications: 'Bildirişlər', notificationsDesc: 'Yenilikləri və fəaliyyət bildirişlərini idarə et.',
    tickets: 'Konsert biletləri', ticketsDesc: 'Rəsmi satıcılar vasitəsilə konsert biletlərini tap.',
    officialPlatforms: 'RƏSMİ PLATFORMLAR',
    officialApps: 'K-pop platformalarını və tətbiqlərini kəşf et',
    appsDescription: 'K-pop xəbərləri, artist yenilikləri, paylaşımlar və fan məzmunları üçün platformaları ziyarət et.',
    weverseDesc: 'Artist icmaları, rəsmi paylaşımlar və canlı yayımlar üçün Weverse-i ziyarət et.',
    mubeatDesc: 'K-pop məzmunları və fan fəaliyyətləri üçün Mubeat platformasını ziyarət et.',
    platformDesc: 'K-pop məzmunları və yenilikləri ilə tanış olmaq üçün platformanı ziyarət et.',
    visitPlatform: 'Platformaya keç',
    visitMubeat: 'Mubeat-ə keç',
    loginWelcome: 'Yenidən xoş gəlmisən!', signupTitle: 'KPOP WORLD-ə qoşul',
    loginDescription: 'Mövcud hesabına daxil ol.', signupDescription: 'Öz fan hesabını yarat.',
    firstName: 'Ad', lastName: 'Soyad', age: 'Yaş', email: 'E-poçt ünvanı',
    password: 'Şifrə', pleaseWait: 'Zəhmət olmasa gözlə...', login: 'Daxil ol',
    createAccount: 'Hesab yarat', noAccount: 'Hesabın yoxdur?',
    haveAccount: 'Artıq hesabın var?', signUp: 'Qeydiyyatdan keç',
    close: 'Bağla', featurePreparing: 'Bu funksiya hazırlanır və hazırda aktiv deyil.',
    featureClose: 'Bağla',
    loginError: 'Giriş uğursuz oldu. İlk dəfə daxil olursansa, zəhmət olmasa hesab yarat.',
    emailConfirm: 'Hesabın yaradıldı. Daxil olmamışdan əvvəl e-poçt ünvanını təsdiqlə.',
    wikiDisclaimer: 'Wikipedia istifadəçilər tərəfindən redaktə olunan ensiklopediyadır.',
    kpopInfo: 'K-pop haqqında məlumat əldə etmək istəyirsənsə, aşağıdakı linkə daxil ol.',
    kpopHistory: 'K-pop tarixi və məlumatları'
  },

  en: {
    home: 'Home', groups: 'K-pop Groups', fanGroups: 'Fan Groups',
    music: 'Music', services: 'Additional Services', apps: 'Official Apps',
    profile: 'My Profile', welcomeLabel: 'YOUR K-POP UNIVERSE',
    heroTitle1: 'Your Favourite Artists.', heroTitle2: 'Your Favourite World.',
    heroText: 'Discover K-pop groups, enjoy music, connect with fans and explore your own K-pop world.',
    welcome: 'Welcome to KPOP WORLD!', howEnter: 'How would you like to enter?',
    oldFan: "I'm a long-time fan", newFan: "I'm a first-time visitor",
    findFavourites: 'FIND YOUR FAVOURITES', groupQuestion: 'Which K-pop Group Do You Love?',
    groupDescription: 'Use the search below for K-pop history, K-pop, artists, and groups.',
    searchPlaceholder: 'Search any K-pop group or artist...',
    searchNote: 'Search results come from Wikipedia.',
    searching: 'Searching...', noResults: 'No matching results found.',
    searchError: 'Could not load Wikipedia information.',
    readWikipedia: 'Read on Wikipedia',
    weverseNote: 'Sign up on Weverse for livestreams, comebacks, and posts from K-pop artists and groups.',
    visitWeverse: 'Weverse-ə keç', community: 'FIND YOUR COMMUNITY',
    fanTitle: 'Fan Groups', fanDescription: 'Meet fans who share your favourite artists and interests.',
    joinGroups: 'Join Fan Groups', joinGroupsDesc: 'Find communities for your favourite K-pop artists.',
    discussions: 'Fan Discussions', discussionsDesc: 'Share your thoughts and talk with other fans.',
    sharePosts: 'Share Your Posts', sharePostsDesc: 'Create posts and share your K-pop interests.',
    badgeStanClub: 'STAN CLUB', badgeLiveChat: 'LIVE CHAT', badgeFanFeed: 'FAN FEED',
    explore: 'Explore', moreExplore: 'MORE TO EXPLORE',
    servicesTitle: 'Additional Services',
    servicesDescription: 'Enjoy more activities and opportunities in KPOP WORLD.',
    games: 'K-pop Games', gamesDesc: 'Play quizzes and fun K-pop games.',
    points: 'Points & Bonuses', pointsDesc: 'Collect points, earn badges and rewards.',
    winners: 'Weekly Winners', winnersDesc: 'Discover the most active fans of the week.',
    notifications: 'Notifications', notificationsDesc: 'Manage updates and activity notifications.',
    tickets: 'Concert Tickets', ticketsDesc: 'Find concert tickets through official sellers.',
    officialPlatforms: 'OFFICIAL PLATFORMS',
    officialApps: 'Explore K-pop Platforms and Apps',
    appsDescription: 'Visit platforms for K-pop news, artist updates, posts and fan content.',
    weverseDesc: 'Visit Weverse for artist communities, official posts and available live content.',
    mubeatDesc: 'Visit Mubeat for K-pop content and fan activities available on its platform.',
    platformDesc: 'Visit this platform to explore K-pop content and updates.',
    visitPlatform: 'Visit Platform',
    visitMubeat: 'Visit Mubeat',
    loginWelcome: 'Welcome Back!', signupTitle: 'Join KPOP WORLD',
    loginDescription: 'Sign in to your existing account.',
    signupDescription: 'Create your personal fan account.',
    firstName: 'First Name', lastName: 'Last Name', age: 'Age',
    email: 'Email Address', password: 'Password', pleaseWait: 'Please wait...',
    login: 'Log In', createAccount: 'Create Account',
    noAccount: "Don't have an account?", haveAccount: 'Already have an account?',
    signUp: 'Sign Up', close: 'Close',
    featurePreparing: 'This feature is being prepared and is not active yet.',
    featureClose: 'Close',
    loginError: 'Login unsuccessful. If this is your first visit, please create an account.',
    emailConfirm: 'Your account has been created. Please confirm your email before logging in.',
    wikiDisclaimer: 'Wikipedia is an encyclopedia edited by its users.',
    kpopInfo: 'If you want to learn more about K-pop, visit the link below.',
    kpopHistory: 'K-pop history and information'
  },

  ko: {
    home: '홈', groups: '케이팝 그룹', fanGroups: '팬 그룹',
    music: '음악', services: '추가 서비스', apps: '공식 앱',
    profile: '내 프로필', welcomeLabel: '나만의 케이팝 세계',
    heroTitle1: '좋아하는 아티스트.', heroTitle2: '좋아하는 세상.',
    heroText: '케이팝 그룹을 발견하고, 음악을 즐기고, 팬들과 소통하며 나만의 케이팝 세계를 만나보세요.',
    welcome: 'KPOP WORLD에 오신 것을 환영합니다!', howEnter: '어떻게 입장하시겠어요?',
    oldFan: '오랫동안 팬이었어요', newFan: '처음 방문했어요',
    findFavourites: '좋아하는 그룹 찾기', groupQuestion: '어떤 케이팝 그룹을 좋아하세요?',
    groupDescription: 'K-pop 역사, K-pop, 아티스트, 그룹 정보는 아래 검색창을 이용하세요.',
    searchPlaceholder: '케이팝 그룹 또는 아티스트 검색...',
    searchNote: '검색 결과는 Wikipedia에서 제공됩니다.',
    searching: '검색 중...', noResults: '검색 결과가 없습니다.',
    searchError: 'Wikipedia 정보를 불러올 수 없습니다.',
    readWikipedia: 'Wikipedia에서 읽기',
    weverseNote: '라이브 방송, 컴백, K-pop 아티스트와 그룹 포스트는 Weverse에 가입하세요.',
    visitWeverse: 'Weverse-ə keç', community: '팬 커뮤니티 찾기',
    fanTitle: '팬 그룹', fanDescription: '좋아하는 케이팝 아티스트와 관심사를 공유하는 팬들을 만나보세요.',
    joinGroups: '팬 그룹 가입', joinGroupsDesc: '좋아하는 케이팝 아티스트의 커뮤니티를 찾아보세요.',
    discussions: '팬 토론', discussionsDesc: '생각을 공유하고 다른 팬들과 이야기하세요.',
    sharePosts: '게시물 공유', sharePostsDesc: '게시물을 만들고 케이팝에 대한 관심사를 공유하세요.',
    badgeStanClub: '스탠 클럽', badgeLiveChat: '라이브 채팅', badgeFanFeed: '팬 피드',
    explore: '둘러보기', moreExplore: '더 알아보기',
    servicesTitle: '추가 서비스', servicesDescription: 'KPOP WORLD에서 더 많은 활동과 기회를 즐겨보세요.',
    games: '케이팝 게임', gamesDesc: '퀴즈와 재미있는 케이팝 게임을 즐겨보세요.',
    points: '포인트 및 보너스', pointsDesc: '포인트를 모으고 배지와 보상을 받아보세요.',
    winners: '이번 주의 우승자', winnersDesc: '이번 주 가장 활발한 팬들을 만나보세요.',
    notifications: '알림', notificationsDesc: '업데이트 및 활동 알림을 관리하세요.',
    tickets: '콘서트 티켓', ticketsDesc: '공식 판매처에서 콘서트 티켓을 찾아보세요.',
    officialPlatforms: '공식 플랫폼', officialApps: '케이팝 플랫폼 및 앱 둘러보기',
    appsDescription: '케이팝 소식, 아티스트 업데이트, 게시물과 팬 콘텐츠를 확인하세요.',
    weverseDesc: '아티스트 커뮤니티, 공식 게시물 및 라이브 콘텐츠를 Weverse에서 확인하세요.',
    mubeatDesc: '케이팝 콘텐츠와 팬 활동을 Mubeat에서 확인하세요.',
    platformDesc: '케이팝 콘텐츠와 최신 소식을 확인하려면 이 플랫폼을 방문하세요.',
    visitPlatform: '플랫폼 방문',
    visitMubeat: 'Mubeat 방문',
    loginWelcome: '다시 오신 것을 환영합니다!', signupTitle: 'KPOP WORLD 가입하기',
    loginDescription: '기존 계정에 로그인하세요.', signupDescription: '나만의 팬 계정을 만드세요.',
    firstName: '이름', lastName: '성', age: '나이', email: '이메일 주소',
    password: '비밀번호', pleaseWait: '잠시만 기다려 주세요...', login: '로그인',
    createAccount: '계정 만들기', noAccount: '계정이 없으신가요?',
    haveAccount: '이미 계정이 있으신가요?', signUp: '가입하기', close: '닫기',
    featurePreparing: '이 기능은 준비 중이며 아직 사용할 수 없습니다.',
    featureClose: '닫기',
    loginError: '로그인에 실패했습니다. 처음 방문하셨다면 계정을 만들어 주세요.',
    emailConfirm: '계정이 생성되었습니다. 로그인하기 전에 이메일을 확인해 주세요.',
    wikiDisclaimer: 'Wikipedia는 사용자가 편집하는 백과사전입니다.',
    kpopInfo: '케이팝에 대해 더 알고 싶다면 아래 링크를 방문하세요.',
    kpopHistory: '케이팝 역사 및 정보'
  },

  es: {
    home: 'Inicio', groups: 'Grupos de K-pop', fanGroups: 'Grupos de fans',
    music: 'Música', services: 'Servicios adicionales', apps: 'Aplicaciones oficiales',
    profile: 'Mi perfil', welcomeLabel: 'TU UNIVERSO K-POP',
    heroTitle1: 'Tus artistas favoritos.', heroTitle2: 'Tu mundo favorito.',
    heroText: 'Descubre grupos de K-pop, disfruta de la música, conecta con otros fans y explora tu propio mundo K-pop.',
    welcome: '¡Bienvenido a KPOP WORLD!', howEnter: '¿Cómo te gustaría entrar?',
    oldFan: 'Soy fan desde hace tiempo', newFan: 'Es mi primera visita',
    findFavourites: 'ENCUENTRA TUS FAVORITOS', groupQuestion: '¿Qué grupo de K-pop te gusta?',
    groupDescription: 'Usa el buscador de abajo para historia del K-pop, K-pop, artistas y grupos.',
    searchPlaceholder: 'Busca un grupo o artista de K-pop...',
    searchNote: 'Los resultados proceden de Wikipedia.',
    searching: 'Buscando...', noResults: 'No se encontraron resultados.',
    searchError: 'No se pudo cargar la información de Wikipedia.',
    readWikipedia: 'Leer en Wikipedia',
    weverseNote: 'Regístrate en Weverse para transmisiones en vivo, comebacks y publicaciones de artistas y grupos.',
    visitWeverse: 'Weverse-ə keç', community: 'ENCUENTRA TU COMUNIDAD',
    fanTitle: 'Grupos de fans', fanDescription: 'Conoce a fans que comparten tus artistas e intereses favoritos.',
    joinGroups: 'Unirse a grupos de fans', joinGroupsDesc: 'Encuentra comunidades de tus artistas favoritos.',
    discussions: 'Debates de fans', discussionsDesc: 'Comparte tus opiniones y habla con otros fans.',
    sharePosts: 'Compartir publicaciones', sharePostsDesc: 'Crea publicaciones y comparte tus intereses de K-pop.',
    badgeStanClub: 'CLUB FAN', badgeLiveChat: 'CHAT EN VIVO', badgeFanFeed: 'MURO FAN',
    explore: 'Explorar', moreExplore: 'MÁS POR DESCUBRIR',
    servicesTitle: 'Servicios adicionales',
    servicesDescription: 'Disfruta de más actividades y oportunidades en KPOP WORLD.',
    games: 'Juegos de K-pop', gamesDesc: 'Juega a concursos y divertidos juegos de K-pop.',
    points: 'Puntos y bonificaciones', pointsDesc: 'Consigue puntos, insignias y recompensas.',
    winners: 'Ganadores de la semana', winnersDesc: 'Descubre a los fans más activos de la semana.',
    notifications: 'Notificaciones', notificationsDesc: 'Gestiona las novedades y notificaciones de actividad.',
    tickets: 'Entradas para conciertos', ticketsDesc: 'Encuentra entradas a través de vendedores oficiales.',
    officialPlatforms: 'PLATAFORMAS OFICIALES',
    officialApps: 'Explora plataformas y aplicaciones de K-pop',
    appsDescription: 'Visita plataformas para consultar noticias, novedades, publicaciones y contenido de fans.',
    weverseDesc: 'Visita Weverse para comunidades de artistas, publicaciones oficiales y contenido en directo.',
    mubeatDesc: 'Visita Mubeat para contenido de K-pop y actividades de fans.',
    platformDesc: 'Visita esta plataforma para descubrir contenido y novedades de K-pop.',
    visitPlatform: 'Visitar plataforma',
    visitMubeat: 'Visitar Mubeat',
    loginWelcome: '¡Bienvenido de nuevo!', signupTitle: 'Únete a KPOP WORLD',
    loginDescription: 'Inicia sesión en tu cuenta.', signupDescription: 'Crea tu cuenta personal de fan.',
    firstName: 'Nombre', lastName: 'Apellido', age: 'Edad',
    email: 'Correo electrónico', password: 'Contraseña', pleaseWait: 'Espera, por favor...',
    login: 'Iniciar sesión', createAccount: 'Crear cuenta',
    noAccount: '¿No tienes una cuenta?', haveAccount: '¿Ya tienes una cuenta?',
    signUp: 'Registrarse', close: 'Cerrar',
    featurePreparing: 'Esta función está en preparación y todavía no está activa.',
    featureClose: 'Cerrar',
    loginError: 'No se pudo iniciar sesión. Si es tu primera visita, crea una cuenta.',
    emailConfirm: 'Tu cuenta ha sido creada. Confirma tu correo antes de iniciar sesión.',
    wikiDisclaimer: 'Wikipedia es una enciclopedia editada por sus usuarios.',
    kpopInfo: 'Si quieres saber más sobre K-pop, visita el siguiente enlace.',
    kpopHistory: 'Historia e información del K-pop'
  },

  ru: {
    home: 'Главная', groups: 'K-pop группы', fanGroups: 'Фан-группы',
    music: 'Музыка', services: 'Дополнительные услуги', apps: 'Официальные приложения',
    profile: 'Мой профиль', welcomeLabel: 'ТВОЯ ВСЕЛЕННАЯ K-POP',
    heroTitle1: 'Твои любимые артисты.', heroTitle2: 'Твой любимый мир.',
    heroText: 'Открывай K-pop группы, наслаждайся музыкой, общайся с фанатами и создавай свой мир K-pop.',
    welcome: 'Добро пожаловать в KPOP WORLD!', howEnter: 'Как ты хочешь войти?',
    oldFan: 'Я давно являюсь фанатом', newFan: 'Я здесь впервые',
    findFavourites: 'НАЙДИ СВОИХ ФАВОРИТОВ', groupQuestion: 'Какую K-pop группу ты любишь?',
    groupDescription: 'Используй поиск ниже для информации об истории K-pop, K-pop, артистах и группах.',
    searchPlaceholder: 'Поиск K-pop группы или артиста...',
    searchNote: 'Результаты поиска получены из Wikipedia.',
    searching: 'Поиск...', noResults: 'Ничего не найдено.',
    searchError: 'Не удалось загрузить информацию из Wikipedia.',
    readWikipedia: 'Читать в Wikipedia',
    weverseNote: 'Зарегистрируйся в Weverse для прямых эфиров, камбэков и постов K-pop артистов и групп.',
    visitWeverse: 'Weverse-ə keç', community: 'НАЙДИ СВОЁ СООБЩЕСТВО',
    fanTitle: 'Фан-группы', fanDescription: 'Знакомься с фанатами, которые разделяют твои интересы и любовь к артистам.',
    joinGroups: 'Вступить в фан-группы', joinGroupsDesc: 'Найди сообщества поклонников любимых K-pop артистов.',
    discussions: 'Обсуждения фанатов', discussionsDesc: 'Делись мыслями и общайся с другими фанатами.',
    sharePosts: 'Публикуй свои посты', sharePostsDesc: 'Создавай публикации и делись интересом к K-pop.',
    badgeStanClub: 'ФАН-КЛУБ', badgeLiveChat: 'ЖИВОЙ ЧАТ', badgeFanFeed: 'ЛЕНТА ФАНАТОВ',
    explore: 'Открыть', moreExplore: 'БОЛЬШЕ ВОЗМОЖНОСТЕЙ',
    servicesTitle: 'Дополнительные услуги',
    servicesDescription: 'Открывай новые занятия и возможности в KPOP WORLD.',
    games: 'K-pop игры', gamesDesc: 'Играй в викторины и другие K-pop игры.',
    points: 'Баллы и бонусы', pointsDesc: 'Собирай баллы, значки и награды.',
    winners: 'Победители недели', winnersDesc: 'Узнай, кто самые активные фанаты недели.',
    notifications: 'Уведомления', notificationsDesc: 'Управляй обновлениями и уведомлениями.',
    tickets: 'Билеты на концерты', ticketsDesc: 'Ищи билеты у официальных продавцов.',
    officialPlatforms: 'ОФИЦИАЛЬНЫЕ ПЛАТФОРМЫ',
    officialApps: 'K-pop платформы и приложения',
    appsDescription: 'Посещай платформы, чтобы следить за новостями, обновлениями артистов и фан-контентом.',
    weverseDesc: 'Посети Weverse для общения в сообществах артистов, официальных публикаций и прямых эфиров.',
    mubeatDesc: 'Посети Mubeat, чтобы найти K-pop контент и активности для фанатов.',
    platformDesc: 'Посети эту платформу, чтобы узнать о K-pop контенте и новостях.',
    visitPlatform: 'Перейти на платформу',
    visitMubeat: 'Перейти в Mubeat',
    loginWelcome: 'С возвращением!', signupTitle: 'Присоединяйся к KPOP WORLD',
    loginDescription: 'Войди в свой аккаунт.', signupDescription: 'Создай личный аккаунт фаната.',
    firstName: 'Имя', lastName: 'Фамилия', age: 'Возраст',
    email: 'Электронная почта', password: 'Пароль', pleaseWait: 'Пожалуйста, подожди...',
    login: 'Войти', createAccount: 'Создать аккаунт',
    noAccount: 'Нет аккаунта?', haveAccount: 'Уже есть аккаунт?',
    signUp: 'Регистрация', close: 'Закрыть',
    featurePreparing: 'Эта функция находится в разработке и пока недоступна.',
    featureClose: 'Закрыть',
    loginError: 'Не удалось войти. Если ты здесь впервые, создай аккаунт.',
    emailConfirm: 'Аккаунт создан. Подтверди электронную почту перед входом.',
    wikiDisclaimer: 'Wikipedia — энциклопедия, которую редактируют пользователи.',
    kpopInfo: 'Если хочешь узнать больше о K-pop, перейди по ссылке ниже.',
    kpopHistory: 'История и информация о K-pop'
  }
}

const languageOptions = [
  { code: 'az', label: 'AZ', name: 'Azərbaycan' },
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'ko', label: 'KO', name: '한국어' },
  { code: 'es', label: 'ES', name: 'Español' },
  { code: 'ru', label: 'RU', name: 'Русский' }
]

const wikipediaDomains = {
  az: 'https://az.wikipedia.org',
  en: 'https://en.wikipedia.org',
  ko: 'https://ko.wikipedia.org',
  es: 'https://es.wikipedia.org',
  ru: 'https://ru.wikipedia.org'
}

const TOP_10_KPOP_GROUPS = [
  { name: 'BTS', accent: '#c084fc' },
  { name: 'BLACKPINK', accent: '#f0abfc' },
  { name: 'Stray Kids', accent: '#a855f7' },
  { name: 'TWICE', accent: '#e879f9' },
  { name: 'NewJeans', accent: '#d8b4fe' },
  { name: 'SEVENTEEN', accent: '#c084fc' },
  { name: 'aespa', accent: '#f5d0fe' },
  { name: 'ITZY', accent: '#e9d5ff' },
  { name: 'ENHYPEN', accent: '#d8b4fe' },
  { name: 'LE SSERAFIM', accent: '#f0abfc' }
]

const TEN_KPOP_SLIDES = [
  {
    group: 'BTS',
    member: 'Bangtan Boys',
    badge: '✦',
    grad: 'linear-gradient(135deg, #2e1065 0%, #7e22ce 55%, #d8b4fe 100%)',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Bangtan_Boys_in_October_2013.jpg'
  },
  {
    group: 'BLACKPINK',
    member: 'BLACKPINK Live',
    badge: '♡',
    grad: 'linear-gradient(135deg, #18181b 0%, #db2777 55%, #f9a8d4 100%)',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Blackpink.jpg'
  },
  {
    group: 'Stray Kids',
    member: 'Stray Kids Stage',
    badge: '★',
    grad: 'linear-gradient(135deg, #1e1b4b 0%, #4338ca 55%, #a5b4fc 100%)',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Stray_Kids_230109.jpg'
  },
  {
    group: 'TWICE',
    member: 'Nayeon · TWICE',
    badge: '♫',
    grad: 'linear-gradient(135deg, #4a044e 0%, #c026d3 55%, #f5d0fe 100%)',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Nayeon_of_TWICE_in_2022.jpg'
  },
  {
    group: 'NewJeans',
    member: 'Minji · NewJeans',
    badge: '✿',
    grad: 'linear-gradient(135deg, #172554 0%, #2563eb 55%, #93c5fd 100%)',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Minji_of_NewJeans_in_2023.jpg'
  },
  {
    group: 'SEVENTEEN',
    member: 'SEVENTEEN Showcase',
    badge: '💎',
    grad: 'linear-gradient(135deg, #134e4a 0%, #0d9488 55%, #99f6e4 100%)',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Seventeen_Debut_Showcase_May_2015.jpg'
  },
  {
    group: 'aespa',
    member: 'Karina · aespa',
    badge: '✧',
    grad: 'linear-gradient(135deg, #311042 0%, #9333ea 55%, #e9d5ff 100%)',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Karina_of_aespa_in_2023.jpg'
  },
  {
    group: 'ITZY',
    member: 'Yeji · ITZY',
    badge: '⚡',
    grad: 'linear-gradient(135deg, #4c0519 0%, #e11d48 55%, #fda4af 100%)',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Yeji_of_ITZY_in_2023.jpg'
  },
  {
    group: 'ENHYPEN',
    member: 'Jungwon · ENHYPEN',
    badge: '🌙',
    grad: 'linear-gradient(135deg, #1e293b 0%, #6366f1 55%, #c7d2fe 100%)',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Jungwon_of_ENHYPEN_in_2023.jpg'
  },
  {
    group: 'LE SSERAFIM',
    member: 'Chaewon · LE SSERAFIM',
    badge: '🎤',
    grad: 'linear-gradient(135deg, #3b0764 0%, #a855f7 55%, #f3e8ff 100%)',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Chaewon_of_LE_SSERAFIM_in_2023.jpg'
  }
]

const albumHeaderTexts = {
  az: { heading: 'K-popa aid şəkillər', prev: 'Geri', next: 'İrəli' },
  en: { heading: 'K-pop related photos', prev: 'Prev', next: 'Next' },
  ko: { heading: 'K-pop 관련 사진', prev: '이전', next: '다음' },
  es: { heading: 'Fotos relacionadas con el K-pop', prev: 'Anterior', next: 'Siguiente' },
  ru: { heading: 'Фотографии, связанные с K-pop', prev: 'Назад', next: 'Вперёд' }
}

function FivePetalFlower({ className = '' }) {
  return (
    <svg
      className={`five-petal-flower ${className}`}
      viewBox="0 0 120 120"
      width="74"
      height="74"
      aria-hidden="true"
    >
      <g transform="translate(60,60)">
        <ellipse cx="0" cy="-28" rx="15" ry="25" fill="#451c73" transform="rotate(0)" />
        <ellipse cx="0" cy="-28" rx="15" ry="25" fill="#58288c" transform="rotate(72)" />
        <ellipse cx="0" cy="-28" rx="15" ry="25" fill="#451c73" transform="rotate(144)" />
        <ellipse cx="0" cy="-28" rx="15" ry="25" fill="#58288c" transform="rotate(216)" />
        <ellipse cx="0" cy="-28" rx="15" ry="25" fill="#451c73" transform="rotate(288)" />
        <circle cx="0" cy="0" r="11" fill="#d8b4fe" stroke="#37155e" strokeWidth="3" />
      </g>
    </svg>
  )
}

function KpopIntroSplash() {
  const [visible, setVisible] = useState(true)
  const [closing, setClosing] = useState(false)
  const [poppedGroups, setPoppedGroups] = useState([])
  const [bursts, setBursts] = useState([])
  const [shuffleTick, setShuffleTick] = useState(0)
  const [slotOrder, setSlotOrder] = useState(() => TOP_10_KPOP_GROUPS.map((_, idx) => idx))

  useEffect(() => {
    const fadeTimer = setTimeout(() => {
      setClosing(true)
    }, 9600)

    const hideTimer = setTimeout(() => {
      setVisible(false)
    }, 10200)

    return () => {
      clearTimeout(fadeTimer)
      clearTimeout(hideTimer)
    }
  }, [])

  useEffect(() => {
    const moveInterval = setInterval(() => {
      setShuffleTick((t) => t + 1)
      setSlotOrder((prev) => {
        const copy = [...prev]
        const i = Math.floor(Math.random() * copy.length)
        const j = Math.floor(Math.random() * copy.length)
        ;[copy[i], copy[j]] = [copy[j], copy[i]]
        return copy
      })
    }, 950)

    return () => clearInterval(moveInterval)
  }, [])

  if (!visible) return null

  const closeSplashNow = () => {
    setClosing(true)
    setTimeout(() => setVisible(false), 220)
  }

  const handlePopOrb = (e, label, color = '#e9d5ff') => {
    e.stopPropagation()
    if (!label || poppedGroups.includes(label)) return

    const rect = e.currentTarget.getBoundingClientRect()
    const cx = e.clientX || rect.left + rect.width / 2
    const cy = e.clientY || rect.top + rect.height / 2
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`

    setPoppedGroups((prev) => [...prev, label])

    const sparks = Array.from({ length: 18 }, (_, i) => {
      const rad = (i / 18) * Math.PI * 2
      const dist = 42 + (i % 3) * 26
      return {
        tx: `${Math.round(Math.cos(rad) * dist)}px`,
        ty: `${Math.round(Math.sin(rad) * dist)}px`,
        color: i % 2 === 0 ? '#ffffff' : color
      }
    })

    setBursts((prev) => [
      ...prev.slice(-16),
      {
        id,
        x: cx,
        y: cy,
        color,
        sparks
      }
    ])
  }

  return (
    <div
      className={`kpop-splash-screen ${closing ? 'is-closing' : ''}`}
      role="dialog"
      aria-label="KPOP WORLD Opening Animation"
    >
      <div className="splash-topbar">
        <button
          type="button"
          className="splash-skip-btn"
          onClick={closeSplashNow}
        >
          SKIP ✕
        </button>
      </div>

      <div className="splash-main-row">
        <div className="splash-wheel-box">
          <div className="splash-ring splash-ring-outer" />
          <div className="splash-ring splash-ring-inner" />
          <div className="splash-center-blast" />

          <div className="splash-orbit-ring">
            {TOP_10_KPOP_GROUPS.map((item, idx) => {
              if (poppedGroups.includes(item.name)) return null

              const targetSlot = slotOrder[idx] ?? idx
              const angle = (360 / TOP_10_KPOP_GROUPS.length) * targetSlot
              const jitterX = (((idx * 17 + shuffleTick * 13) % 23) - 11)
              const jitterY = (((idx * 23 + shuffleTick * 9) % 23) - 11)

              return (
                <button
                  key={item.name}
                  type="button"
                  className="splash-group-orb"
                  style={{
                    '--orb-angle': `${angle}deg`,
                    '--orb-dist': '258px',
                    '--jitter-x': `${jitterX}px`,
                    '--jitter-y': `${jitterY}px`
                  }}
                  onClick={(e) => handlePopOrb(e, item.name, item.accent)}
                >
                  {item.name}
                </button>
              )
            })}
          </div>

          <div className="splash-center-badge">
            <div className="splash-core-kicker">K-POP</div>
            <div className="splash-core-title">KPOP WORLD</div>
          </div>
        </div>
      </div>

      {bursts.map((b) => (
        <div key={b.id}>
          <div
            className="splash-mini-boom"
            style={{
              left: `${b.x}px`,
              top: `${b.y}px`,
              borderColor: b.color,
              boxShadow: `0 0 24px ${b.color}`
            }}
          />
          {b.sparks.map((s, idx) => (
            <span
              key={`${b.id}-${idx}`}
              className="splash-spark"
              style={{
                left: `${b.x}px`,
                top: `${b.y}px`,
                '--sx': s.tx,
                '--sy': s.ty,
                backgroundColor: s.color
              }}
            />
          ))}
        </div>
      ))}
    </div>
  )
}

function Header({ language, setLanguage, user, openPage }) {
  const t = translations[language] || translations.az
  const navigate = useNavigate()
  const location = useLocation()

  const menu = [
    ['/', t.home],
    ['/groups', t.groups],
    ['/fan-community', t.fanGroups],
    ['/music', t.music],
    ['/services', t.services],
    ['/official-apps', t.apps]
  ]

  return (
    <header className="navbar">
      <Link to="/" className="logo">🎤 KPOP WORLD</Link>

      <nav>
        {menu.map(([path, label]) => (
          <Link
            key={path}
            to={path}
            className={location.pathname === path ? 'active-nav-link' : ''}
          >
            {label}
          </Link>
        ))}
      </nav>

      <div className="navbar-actions">
        <label className="language-select-wrap">
          <span className="language-icon">文</span>
          <select
            className="language-select"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            aria-label="Choose language"
          >
            {languageOptions.map((option) => (
              <option key={option.code} value={option.code}>
                {option.label} — {option.name}
              </option>
            ))}
          </select>
        </label>

        <button className="login-btn" onClick={() => user ? navigate('/profile') : openPage('login')}>
          {t.profile}
        </button>
      </div>
    </header>
  )
}

function HomePage({ language, openPage }) {
  const t = translations[language] || translations.az

  return (
    <main>
      <section className="hero" id="home">
        <div className="hero-content">
          <span className="welcome-label">{t.welcomeLabel}</span>
          <h1>{t.heroTitle1}<br />{t.heroTitle2}</h1>
          <p>{t.heroText}</p>

          <div className="kpop-info-link">
            <p>{t.kpopInfo}</p>
            <a
              href="https://guides.loc.gov/k-pop/introduction"
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.kpopHistory}
            </a>
          </div>
        </div>

        <div className="welcome-card">
          <div className="music-icon">♫</div>
          <h2>{t.welcome}</h2>
          <p>{t.howEnter}</p>
          <button onClick={() => openPage('login')}>{t.oldFan}</button>
          <button className="secondary-btn" onClick={() => openPage('signup')}>
            {t.newFan}
          </button>
        </div>
      </section>
    </main>
  )
}

function GroupsPage({ language }) {
  const [search, setSearch] = useState('')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const [slideIndex, setSlideIndex] = useState(0)
  const [spinClass, setSpinClass] = useState('')
  const [imgFailedMap, setImgFailedMap] = useState({})

  const t = translations[language] || translations.az
  const albumText = albumHeaderTexts[language] || albumHeaderTexts.az
  const domain = wikipediaDomains[language] || wikipediaDomains.az

  const totalSlides = TEN_KPOP_SLIDES.length
  const currentIndex = ((slideIndex % totalSlides) + totalSlides) % totalSlides
  const currentSlide = TEN_KPOP_SLIDES[currentIndex]
  const showFallbackCard = Boolean(imgFailedMap[currentIndex])

  const triggerSpin = (dir) => {
    setSpinClass('')
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setSpinClass(dir === 'prev' ? 'spin-trigger-prev' : 'spin-trigger-next')
      })
    })
  }

  const goToNext = () => {
    setSlideIndex((prev) => (prev + 1) % totalSlides)
    triggerSpin('next')
  }

  const goToPrev = () => {
    setSlideIndex((prev) => (prev - 1 + totalSlides) % totalSlides)
    triggerSpin('prev')
  }

  useEffect(() => {
    const query = search.trim()

    if (query.length < 2) {
      setResults([])
      setError('')
      setLoading(false)
      return
    }

    const controller = new AbortController()

    const timeout = setTimeout(async () => {
      setLoading(true)
      setError('')

      try {
        const url = `${domain}/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(query)}&format=json&origin=*`
        const response = await fetch(url, { signal: controller.signal })

        if (!response.ok) throw new Error('Search failed')

        const data = await response.json()
        setResults(data?.query?.search || [])
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(t.searchError)
          setResults([])
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }, 350)

    return () => {
      clearTimeout(timeout)
      controller.abort()
    }
  }, [search, domain, t.searchError])

  const cleanSnippet = (snippet) => {
    const element = document.createElement('div')
    element.innerHTML = snippet || ''
    return element.textContent || ''
  }

  return (
    <section className="home-section groups-section page-section groups-split-section">
      <div className="groups-left-pane">
        <span className="section-label">{t.findFavourites}</span>
        <h2 className="groups-big-heading">{t.groupQuestion}</h2>
        <p className="groups-big-lead">{t.groupDescription}</p>

        <div className="large-search">
          <span>⌕</span>
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.searchPlaceholder}
          />
        </div>

        <p className="groups-big-note">{t.searchNote}</p>
        {loading && <p className="wiki-status">{t.searching}</p>}
        {error && <p className="wiki-status wiki-error">{error}</p>}

        {!loading && !error && search.trim().length >= 2 && results.length === 0 && (
          <p className="wiki-status">{t.noResults}</p>
        )}

        {results.length > 0 && (
          <div className="wiki-results">
            {results.slice(0, 6).map((result) => (
              <article className="wiki-result-card" key={result.pageid}>
                <h3>{result.title}</h3>
                <p>{cleanSnippet(result.snippet)}</p>
                <a href={`${domain}/?curid=${result.pageid}`} target="_blank" rel="noopener noreferrer">
                  {t.readWikipedia}
                </a>
              </article>
            ))}
          </div>
        )}

        <div className="weverse-big-box">
          <p className="groups-big-lead">{t.weverseNote}</p>
          <a
            href="https://weverse.io/"
            target="_blank"
            rel="noopener noreferrer"
            className="weverse-link-rect-btn"
          >
            {t.visitWeverse}
          </a>
        </div>
      </div>

      <div className="groups-right-pane">
        <div className="groups-album-card">
          <h3 className="groups-album-main-title">{albumText.heading}</h3>

          <div
            className={`groups-album-stage ${spinClass}`}
            onClick={goToNext}
            onAnimationEnd={() => setSpinClass('')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') goToNext()
              if (e.key === 'ArrowLeft') goToPrev()
            }}
          >
            {!showFallbackCard ? (
              <img
                src={currentSlide.url}
                alt={currentSlide.member}
                className="groups-album-img"
                onError={() =>
                  setImgFailedMap((prev) => ({ ...prev, [currentIndex]: true }))
                }
              />
            ) : (
              <div
                className="groups-cute-slide-card"
                style={{ background: currentSlide.grad }}
              >
                <span className="groups-cute-badge">{currentSlide.badge}</span>
                <span className="groups-cute-group">{currentSlide.group}</span>
                <span className="groups-cute-member">{currentSlide.member}</span>
              </div>
            )}
          </div>

          <div className="groups-album-nav">
            <button type="button" className="album-nav-btn" onClick={goToPrev}>
              ← {albumText.prev}
            </button>
            <span className="album-nav-counter">
              {currentIndex + 1} / {totalSlides}
            </span>
            <button type="button" className="album-nav-btn" onClick={goToNext}>
              {albumText.next} →
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

function FanCommunityPage({ language }) {
  const t = translations[language] || translations.az
  const navigate = useNavigate()

  const cards = [
    { icon: '♡', tag: t.badgeStanClub, title: t.joinGroups, description: t.joinGroupsDesc, path: '/fan-groups' },
    { icon: '💬', tag: t.badgeLiveChat, title: t.discussions, description: t.discussionsDesc, path: '/fan-discussions' },
    { icon: '✦', tag: t.badgeFanFeed, title: t.sharePosts, description: t.sharePostsDesc, path: '/fan-posts' }
  ]

  return (
    <section className="home-section fan-section page-section">
      <div className="fan-header-row">
        <FivePetalFlower className="fan-side-flower fan-flower-left" />

        <div className="fan-header-center">
          <span className="section-label">{t.community}</span>
          <h2>{t.fanTitle}</h2>
          <p className="section-description">{t.fanDescription}</p>
        </div>

        <FivePetalFlower className="fan-side-flower fan-flower-right" />
      </div>

      <div className="feature-grid">
        {cards.map((card) => (
          <article className="feature-card" key={card.path}>
            <span className="fan-water-wave fan-wave-1" aria-hidden="true" />
            <span className="fan-water-wave fan-wave-2" aria-hidden="true" />
            <span className="fan-water-wave fan-wave-3" aria-hidden="true" />

            <div className="fan-card-center-box">
              <div className="feature-icon" aria-hidden="true">
                <span className="feature-icon-glyph">{card.icon}</span>
              </div>
              <span className="fan-card-badge">{card.tag}</span>
              <h3 className="fan-card-title">{card.title}</h3>
              <p className="fan-card-desc">{card.description}</p>
              <button
                type="button"
                className="card-action fan-card-btn"
                onClick={() => navigate(card.path)}
              >
                {t.explore}
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
function MusicPage({ language }) {
  return (
    <section className="music-page page-section">
      <SpotifyMusic language={language} />
    </section>
  )
}

function ServicesPage({ language }) {
  const t = translations[language] || translations.az
  const navigate = useNavigate()

  const services = [
    { icon: '🎮', title: t.games, description: t.gamesDesc, path: '/games' },
    { icon: '⭐', title: t.points, description: t.pointsDesc, path: '/points-bonuses' },
    { icon: '🏆', title: t.winners, description: t.winnersDesc, path: '/weekly-winner' },
    { icon: '🔔', title: t.notifications, description: t.notificationsDesc, path: '/notifications' },
    { icon: '🎟️', title: t.tickets, description: t.ticketsDesc, path: '/concert-tickets' }
  ]

  const verticalChars = ['K', 'P', 'O', 'P']

  return (
    <section className="home-section services-section page-section">
      <div className="side-kpop-col side-kpop-left" aria-hidden="true">
        {verticalChars.map((ch, idx) => (
          <span
            key={`l-${idx}`}
            className="side-kpop-char"
            style={{ '--wave-delay': `${idx * 0.09}s` }}
          >
            {ch}
          </span>
        ))}
      </div>

      <div className="side-kpop-col side-kpop-right" aria-hidden="true">
        {verticalChars.map((ch, idx) => (
          <span
            key={`r-${idx}`}
            className="side-kpop-char"
            style={{ '--wave-delay': `${idx * 0.09}s` }}
          >
            {ch}
          </span>
        ))}
      </div>

      <h2 className="services-main-title">{t.servicesTitle}</h2>
      <p className="services-uppercase-sub">{t.servicesDescription}</p>

      <div className="services-grid">
        {services.map((service) => (
          <article className="service-card" key={service.path}>
            <span className="svc-ripple-circle svc-r1" aria-hidden="true"></span>
            <span className="svc-ripple-circle svc-r2" aria-hidden="true"></span>
            <span className="svc-ripple-circle svc-r3" aria-hidden="true"></span>

            <div className="service-icon-box" aria-hidden="true">
              <span className="service-icon-sticker">{service.icon}</span>
            </div>
            <h3 className="service-card-title">{service.title}</h3>
            <p className="service-card-desc">{service.description}</p>
            <button
              type="button"
              className="service-action-btn"
              onClick={() => navigate(service.path)}
            >
              {t.explore}
            </button>
          </article>
        ))}
      </div>
    </section>
  )
}

function OfficialAppsPage({ language }) {
  const t = translations[language] || translations.az

  const platforms = [
    { name: 'Weverse', symbol: 'W', url: 'https://weverse.io/', description: t.weverseDesc, button: t.visitWeverse },
    { name: 'Mubeat', symbol: 'M', url: 'https://www.mubeat.tv/', description: t.mubeatDesc, button: t.visitMubeat },
    { name: 'YouTube', symbol: '▶', url: 'https://www.youtube.com/', description: t.platformDesc, button: t.visitPlatform },
    { name: 'Instagram', symbol: '◎', url: 'https://www.instagram.com/', description: t.platformDesc, button: t.visitPlatform },
    { name: 'TikTok', symbol: '♪', url: 'https://www.tiktok.com/', description: t.platformDesc, button: t.visitPlatform },
    { name: 'X (Twitter)', symbol: 'X', url: 'https://x.com/', description: t.platformDesc, button: t.visitPlatform },
    { name: 'KProfiles', symbol: 'K', url: 'https://kprofiles.com/', description: t.platformDesc, button: t.visitPlatform },
    { name: 'B-CD', symbol: 'B', url: 'https://b-cd.app/', description: t.platformDesc, button: t.visitPlatform }
  ]

  const headingText = String(t.officialApps || '').toLocaleUpperCase('az')

  return (
    <section className="home-section apps-section page-section">
      <h2 className="apps-main-title">{headingText}</h2>

      <div className="feature-grid apps-grid">
        {platforms.map((platform) => (
          <article className="feature-card app-card" key={platform.name}>
            <span className="app-water-wave app-wave-1" aria-hidden="true" />
            <span className="app-water-wave app-wave-2" aria-hidden="true" />
            <span className="app-water-wave app-wave-3" aria-hidden="true" />

            <div className="app-symbol" aria-hidden="true">{platform.symbol}</div>
            <h3>{platform.name}</h3>
            <p>{platform.description}</p>
            <a href={platform.url} target="_blank" rel="noopener noreferrer" className="app-link-btn">
              {platform.button}
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}

function AuthModal({ page, setPage, form, message, loading, handleChange, handleLogin, handleSignUp, language }) {
  const t = translations[language] || translations.az

  if (page === 'welcome') return null

  return (
    <div className="auth-overlay">
      <div className="auth-card">
        <button className="close-btn" onClick={() => setPage('welcome')} aria-label={t.close}>×</button>
        <h2>{page === 'login' ? t.loginWelcome : t.signupTitle}</h2>
        <p>{page === 'login' ? t.loginDescription : t.signupDescription}</p>

        <form onSubmit={page === 'login' ? handleLogin : handleSignUp}>
          {page === 'signup' && (
            <>
              <input name="firstName" placeholder={t.firstName} value={form.firstName} onChange={handleChange} required />
              <input name="lastName" placeholder={t.lastName} value={form.lastName} onChange={handleChange} required />
              <input name="age" type="number" placeholder={t.age} min="13" max="120" value={form.age} onChange={handleChange} required />
            </>
          )}

          <input name="email" type="email" placeholder={t.email} value={form.email} onChange={handleChange} required />
          <input name="password" type="password" placeholder={t.password} minLength={8} value={form.password} onChange={handleChange} required />

          {message && <p className="auth-message">{message}</p>}

          <button type="submit" className="auth-submit" disabled={loading}>
            {loading ? t.pleaseWait : page === 'login' ? t.login : t.createAccount}
          </button>
        </form>

        <p className="auth-switch">
          {page === 'login' ? t.noAccount : t.haveAccount}{' '}
          <button type="button" onClick={() => setPage(page === 'login' ? 'signup' : 'login')}>
            {page === 'login' ? t.signUp : t.login}
          </button>
        </p>
      </div>
    </div>
  )
}

function App() {
  const navigate = useNavigate()
  const [page, setPage] = useState('welcome')
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const [language, setLanguage] = useState(() => {
    const saved = localStorage.getItem('kpop-world-language')
    return translations[saved] ? saved : 'az'
  })

  const [form, setForm] = useState({
    firstName: '', lastName: '', age: '', email: '', password: ''
  })

  const handleLanguageChange = (nextLang) => {
    const validLang = translations[nextLang] ? nextLang : 'az'
    setLanguage(validLang)
    localStorage.setItem('kpop-world-language', validLang)
    window.dispatchEvent(new CustomEvent('kpop-language-change', { detail: validLang }))
  }

  useEffect(() => {
    localStorage.setItem('kpop-world-language', language)
  }, [language])

  useEffect(() => {
    const syncLanguageFromStorage = () => {
      const saved = localStorage.getItem('kpop-world-language')
      if (saved && translations[saved]) {
        setLanguage((prev) => (prev === saved ? prev : saved))
      }
    }

    window.addEventListener('storage', syncLanguageFromStorage)
    window.addEventListener('focus', syncLanguageFromStorage)

    return () => {
      window.removeEventListener('storage', syncLanguageFromStorage)
      window.removeEventListener('focus', syncLanguageFromStorage)
    }
  }, [])

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null)
    })

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => listener.subscription.unsubscribe()
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((previous) => ({ ...previous, [name]: value }))
  }

  const resetAuthForm = () => {
    setForm({ firstName: '', lastName: '', age: '', email: '', password: '' })
    setMessage('')
  }

  const openPage = (selectedPage) => {
    resetAuthForm()
    setPage(selectedPage)
  }

  const handleSignUp = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')

    const { data, error } = await supabase.auth.signUp({
      email: form.email,
      password: form.password,
      options: {
        emailRedirectTo: window.location.origin,
        data: {
          first_name: form.firstName,
          last_name: form.lastName,
          age: Number(form.age)
        }
      }
    })

    setLoading(false)

    if (error) {
      setMessage(error.message)
      return
    }

    if (data.session) {
      setUser(data.user)
      setPage('welcome')
      navigate('/')
    } else {
      setMessage((translations[language] || translations.az).emailConfirm)
    }
  }

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')

    const { data, error } = await supabase.auth.signInWithPassword({
      email: form.email,
      password: form.password
    })

    setLoading(false)

    if (error) {
      setMessage((translations[language] || translations.az).loginError)
      return
    }

    setUser(data.user)
    setPage('welcome')
    navigate('/')
  }

  return (
    <div className="app">
      <KpopIntroSplash />

      <Header
        language={language}
        setLanguage={handleLanguageChange}
        user={user}
        openPage={openPage}
      />

      <Routes>
        <Route path="/" element={<HomePage language={language} openPage={openPage} />} />
        <Route path="/groups" element={<GroupsPage language={language} />} />
        <Route path="/fan-community" element={<FanCommunityPage language={language} />} />
        <Route path="/music" element={<MusicPage language={language} />} />
        <Route path="/services" element={<ServicesPage language={language} />} />
        <Route path="/official-apps" element={<OfficialAppsPage language={language} />} />

        <Route
          path="/profile"
          element={
            user ? (
              <Profile
                user={user}
                language={language}
                setLanguage={handleLanguageChange}
              />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />
        <Route path="/fan-groups" element={<FanGroups />} />
        <Route path="/fan-discussions" element={<FanDiscussions />} />
        <Route path="/fan-posts" element={<FanPosts />} />
        <Route path="/games" element={<Games />} />
        <Route path="/points-bonuses" element={<PointsBonuses />} />
        <Route path="/weekly-winner" element={<WeeklyWinner />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/concert-tickets" element={<ConcertTickets />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <AuthModal
        page={page}
        setPage={setPage}
        form={form}
        message={message}
        loading={loading}
        handleChange={handleChange}
        handleLogin={handleLogin}
        handleSignUp={handleSignUp}
        language={language}
      />

      <FeedbackWidget
        user={user}
        language={language}
      />
    </div>
  )
}

export default App

