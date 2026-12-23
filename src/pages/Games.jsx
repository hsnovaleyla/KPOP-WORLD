import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabaseClient'

const POINTS_PER_QUESTION = 20
const MAX_GAME_SCORE = 100
const MAX_WEEKLY_SCORE = 300
const TOTAL_WEEKS_CYCLE = 24

const q = (question, options, answer) => ({ question, options, answer })

const baseQuizSets = [
  [
    q('Which group released "Dynamite"?', ['BTS', 'BLACKPINK', 'TWICE', 'EXO'], 'BTS'),
    q('Which company manages BLACKPINK?', ['JYP', 'SM', 'YG', 'HYBE'], 'YG'),
    q('How many members are in Stray Kids?', ['6', '7', '8', '9'], '8'),
    q('What is BTS fandom called?', ['BLINK', 'ARMY', 'STAY', 'ONCE'], 'ARMY'),
    q('Which group debuted in 2016?', ['BTS', 'BLACKPINK', 'ATEEZ', 'TXT'], 'BLACKPINK')
  ],
  [
    q('Which group released "Feel Special"?', ['TWICE', 'IVE', 'aespa', 'ITZY'], 'TWICE'),
    q('What is the fandom name of Stray Kids?', ['MOA', 'STAY', 'ENGENE', 'CARAT'], 'STAY'),
    q('Which group debuted with "Crown"?', ['ENHYPEN', 'TXT', 'TREASURE', 'RIIZE'], 'TXT'),
    q('Which group has a member named Karina?', ['IVE', 'aespa', 'ITZY', 'NMIXX'], 'aespa'),
    q('What is BLACKPINK fandom called?', ['BLINK', 'ARMY', 'ONCE', 'MIDZY'], 'BLINK')
  ],
  [
    q('Which group released "Super Shy"?', ['NewJeans', 'IVE', 'TWICE', 'LE SSERAFIM'], 'NewJeans'),
    q('Which group has a member named Felix?', ['ATEEZ', 'TXT', 'Stray Kids', 'EXO'], 'Stray Kids'),
    q('What is the fandom name of TWICE?', ['BLINK', 'ONCE', 'STAY', 'MOA'], 'ONCE'),
    q('Which group debuted in 2018?', ['BTS', 'Stray Kids', 'BLACKPINK', 'EXO'], 'Stray Kids'),
    q('Which group released "Love Dive"?', ['IVE', 'aespa', 'ITZY', 'NewJeans'], 'IVE')
  ],
  [
    q('Which group released "Next Level"?', ['aespa', 'ITZY', 'NMIXX', 'TWICE'], 'aespa'),
    q('What is SEVENTEEN fandom called?', ['CARAT', 'ENGENE', 'ATINY', 'MOA'], 'CARAT'),
    q('Which group released "Butter"?', ['BTS', 'SEVENTEEN', 'ATEEZ', 'NCT'], 'BTS'),
    q('Which group debuted with "DALLA DALLA"?', ['ITZY', 'BLACKPINK', 'Red Velvet', 'IVE'], 'ITZY'),
    q('What is ENHYPEN fandom called?', ['ENGENE', 'STAY', 'ARMY', 'ONCE'], 'ENGENE')
  ],
  [
    q('Which group released "ANTIFRAGILE"?', ['LE SSERAFIM', 'IVE', 'aespa', 'TWICE'], 'LE SSERAFIM'),
    q('What is ATEEZ fandom called?', ['ATINY', 'CARAT', 'MOA', 'BLINK'], 'ATINY'),
    q('Which group released "Psycho"?', ['Red Velvet', 'TWICE', 'BLACKPINK', 'ITZY'], 'Red Velvet'),
    q('Which group released "MANIAC"?', ['Stray Kids', 'BTS', 'TXT', 'EXO'], 'Stray Kids'),
    q('What is TXT fandom called?', ['MOA', 'STAY', 'ENGENE', 'CARAT'], 'MOA')
  ],
  [
    q('Which group released "Hype Boy"?', ['NewJeans', 'IVE', 'aespa', 'LE SSERAFIM'], 'NewJeans'),
    q('Which group released "Love Shot"?', ['EXO', 'BTS', 'SEVENTEEN', 'ATEEZ'], 'EXO'),
    q('What is IVE fandom called?', ['DIVE', 'ONCE', 'STAY', 'MIDZY'], 'DIVE'),
    q('Which group released "WANNABE"?', ['ITZY', 'TWICE', 'aespa', 'NMIXX'], 'ITZY'),
    q('Which group released "Magnetic"?', ['ILLIT', 'NewJeans', 'IVE', 'aespa'], 'ILLIT')
  ]
]

const baseDecodeSets = [
  [
    q('RM, Jin, SUGA, j-hope, Jimin, V and Jung Kook belong to which group?', ['EXO', 'BTS', 'NCT', 'SEVENTEEN'], 'BTS'),
    q('Jisoo, Jennie, Rosé and Lisa are members of which group?', ['aespa', 'IVE', 'BLACKPINK', 'ITZY'], 'BLACKPINK'),
    q('Bang Chan, Lee Know, Changbin and Hyunjin belong to which group?', ['ATEEZ', 'TXT', 'Stray Kids', 'ENHYPEN'], 'Stray Kids'),
    q('Nayeon, Sana, Jihyo and Tzuyu belong to which group?', ['Red Velvet', 'TWICE', 'IVE', 'LE SSERAFIM'], 'TWICE'),
    q('This group debuted with "Crown" in 2019.', ['TXT', 'ENHYPEN', 'TREASURE', 'RIIZE'], 'TXT')
  ],
  [
    q('This group has members Karina, Giselle, Winter and Ningning.', ['IVE', 'aespa', 'ITZY', 'NMIXX'], 'aespa'),
    q('This group includes members Wonyoung and Yujin.', ['IVE', 'TWICE', 'BLACKPINK', 'NewJeans'], 'IVE'),
    q('This group has members Yeonjun, Soobin, Beomgyu, Taehyun and Huening Kai.', ['BTS', 'TXT', 'EXO', 'NCT'], 'TXT'),
    q('This girl group debuted in 2022 and has five members.', ['NewJeans', 'TWICE', 'Red Velvet', 'ITZY'], 'NewJeans'),
    q('This group has a member named Hongjoong.', ['ATEEZ', 'Stray Kids', 'ENHYPEN', 'SEVENTEEN'], 'ATEEZ')
  ],
  [
    q('This group has members S.Coups, Hoshi and Woozi.', ['NCT', 'SEVENTEEN', 'EXO', 'BTS'], 'SEVENTEEN'),
    q('This group includes members Jungwon and Sunghoon.', ['TXT', 'ENHYPEN', 'ATEEZ', 'RIIZE'], 'ENHYPEN'),
    q('This group has members Irene, Seulgi and Wendy.', ['TWICE', 'Red Velvet', 'IVE', 'aespa'], 'Red Velvet'),
    q('This group includes members Yeji and Ryujin.', ['ITZY', 'NMIXX', 'IVE', 'BLACKPINK'], 'ITZY'),
    q('This group has members Mark and Taeyong.', ['EXO', 'NCT', 'BTS', 'TXT'], 'NCT')
  ],
  [
    q('This group includes members Sakura, Chaewon and Kazuha.', ['LE SSERAFIM', 'TWICE', 'IVE', 'aespa'], 'LE SSERAFIM'),
    q('This group has members San, Yunho and Seonghwa.', ['ATEEZ', 'Stray Kids', 'TXT', 'ENHYPEN'], 'ATEEZ'),
    q('This group includes members Baekhyun, Chanyeol and D.O.', ['EXO', 'BTS', 'SEVENTEEN', 'NCT'], 'EXO'),
    q('This group includes members Haewon and Sullyoon.', ['NMIXX', 'ITZY', 'NewJeans', 'IVE'], 'NMIXX'),
    q('This group includes members Anton and Wonbin.', ['RIIZE', 'TXT', 'ENHYPEN', 'ATEEZ'], 'RIIZE')
  ],
  [
    q('This group includes members Momo, Mina and Dahyun.', ['TWICE', 'BLACKPINK', 'Red Velvet', 'IVE'], 'TWICE'),
    q('This group includes members Han, Seungmin and I.N.', ['Stray Kids', 'BTS', 'ATEEZ', 'SEVENTEEN'], 'Stray Kids'),
    q('This group includes members Joshua, DK and Vernon.', ['SEVENTEEN', 'NCT', 'EXO', 'TXT'], 'SEVENTEEN'),
    q('This group includes members Liz and Leeseo.', ['IVE', 'aespa', 'NewJeans', 'LE SSERAFIM'], 'IVE'),
    q('This group includes members Ni-ki and Jay.', ['ENHYPEN', 'Stray Kids', 'ATEEZ', 'RIIZE'], 'ENHYPEN')
  ],
  [
    q('This group includes members Minji, Danielle and Haerin.', ['NewJeans', 'TWICE', 'ITZY', 'aespa'], 'NewJeans'),
    q('This group includes members Joy and Yeri.', ['Red Velvet', 'BLACKPINK', 'IVE', 'NMIXX'], 'Red Velvet'),
    q('This group includes members Lia and Chaeryeong.', ['ITZY', 'TWICE', 'LE SSERAFIM', 'NewJeans'], 'ITZY'),
    q('This group includes members Jaehyun and Haechan.', ['NCT', 'EXO', 'BTS', 'SEVENTEEN'], 'NCT'),
    q('This group includes members Mingyu and Wonwoo.', ['SEVENTEEN', 'ATEEZ', 'TXT', 'ENHYPEN'], 'SEVENTEEN')
  ]
]

const baseMatchSets = [
  [
    q('Which group is Jung Kook a member of?', ['BTS', 'EXO', 'TXT', 'NCT'], 'BTS'),
    q('Which group is Lisa a member of?', ['TWICE', 'BLACKPINK', 'ITZY', 'IVE'], 'BLACKPINK'),
    q('Which group is Felix a member of?', ['ATEEZ', 'ENHYPEN', 'Stray Kids', 'TXT'], 'Stray Kids'),
    q('Which group is Wonyoung a member of?', ['IVE', 'aespa', 'LE SSERAFIM', 'NewJeans'], 'IVE'),
    q('Which group is Yeonjun a member of?', ['BTS', 'TXT', 'SEVENTEEN', 'NCT'], 'TXT')
  ],
  [
    q('Which group is Karina a member of?', ['IVE', 'aespa', 'ITZY', 'NMIXX'], 'aespa'),
    q('Which group is Nayeon a member of?', ['BLACKPINK', 'TWICE', 'Red Velvet', 'IVE'], 'TWICE'),
    q('Which group is Bang Chan a member of?', ['ATEEZ', 'TXT', 'Stray Kids', 'ENHYPEN'], 'Stray Kids'),
    q('Which group is Hanni a member of?', ['NewJeans', 'IVE', 'LE SSERAFIM', 'aespa'], 'NewJeans'),
    q('Which group is Hongjoong a member of?', ['EXO', 'ATEEZ', 'NCT', 'BTS'], 'ATEEZ')
  ],
  [
    q('Which group is Hoshi a member of?', ['SEVENTEEN', 'EXO', 'BTS', 'NCT'], 'SEVENTEEN'),
    q('Which group is Sunghoon a member of?', ['TXT', 'ENHYPEN', 'ATEEZ', 'RIIZE'], 'ENHYPEN'),
    q('Which group is Irene a member of?', ['TWICE', 'Red Velvet', 'IVE', 'aespa'], 'Red Velvet'),
    q('Which group is Yeji a member of?', ['ITZY', 'NMIXX', 'IVE', 'BLACKPINK'], 'ITZY'),
    q('Which group is Taeyong a member of?', ['EXO', 'NCT', 'BTS', 'TXT'], 'NCT')
  ],
  [
    q('Which group is Chaewon a member of?', ['LE SSERAFIM', 'IVE', 'TWICE', 'aespa'], 'LE SSERAFIM'),
    q('Which group is San a member of?', ['ATEEZ', 'Stray Kids', 'TXT', 'ENHYPEN'], 'ATEEZ'),
    q('Which group is Baekhyun a member of?', ['EXO', 'BTS', 'SEVENTEEN', 'NCT'], 'EXO'),
    q('Which group is Haewon a member of?', ['NMIXX', 'ITZY', 'NewJeans', 'IVE'], 'NMIXX'),
    q('Which group is Wonbin a member of?', ['RIIZE', 'TXT', 'ENHYPEN', 'ATEEZ'], 'RIIZE')
  ],
  [
    q('Which group is Sana a member of?', ['TWICE', 'BLACKPINK', 'Red Velvet', 'IVE'], 'TWICE'),
    q('Which group is Hyunjin a member of?', ['Stray Kids', 'BTS', 'ATEEZ', 'SEVENTEEN'], 'Stray Kids'),
    q('Which group is Woozi a member of?', ['SEVENTEEN', 'NCT', 'EXO', 'TXT'], 'SEVENTEEN'),
    q('Which group is Yujin a member of?', ['IVE', 'aespa', 'NewJeans', 'LE SSERAFIM'], 'IVE'),
    q('Which group is Jungwon a member of?', ['ENHYPEN', 'Stray Kids', 'ATEEZ', 'RIIZE'], 'ENHYPEN')
  ],
  [
    q('Which group is Haerin a member of?', ['NewJeans', 'TWICE', 'ITZY', 'aespa'], 'NewJeans'),
    q('Which group is Seulgi a member of?', ['Red Velvet', 'BLACKPINK', 'IVE', 'NMIXX'], 'Red Velvet'),
    q('Which group is Ryujin a member of?', ['ITZY', 'TWICE', 'LE SSERAFIM', 'NewJeans'], 'ITZY'),
    q('Which group is Mark a member of?', ['NCT', 'EXO', 'BTS', 'SEVENTEEN'], 'NCT'),
    q('Which group is S.Coups a member of?', ['SEVENTEEN', 'ATEEZ', 'TXT', 'ENHYPEN'], 'SEVENTEEN')
  ]
]

const build24WeekSets = (baseSets) => {
  const weeks = []
  for (let w = 0; w < TOTAL_WEEKS_CYCLE; w++) {
    const setA = baseSets[w % baseSets.length]
    const setB = baseSets[(w + 1) % baseSets.length]
    const merged = [
      setA[0],
      setB[1],
      setA[2],
      setB[3],
      setA[4]
    ]
    weeks.push(merged)
  }
  return weeks
}

const games = [
  {
    id: 'quiz',
    badge: '🧠',
    titleKey: 'gameQuizTitle',
    descKey: 'gameQuizDesc',
    weeklyQuestions: build24WeekSets(baseQuizSets)
  },
  {
    id: 'guess',
    badge: '🔍',
    titleKey: 'gameGuessTitle',
    descKey: 'gameGuessDesc',
    weeklyQuestions: build24WeekSets(baseDecodeSets)
  },
  {
    id: 'match',
    badge: '🧩',
    titleKey: 'gameMatchTitle',
    descKey: 'gameMatchDesc',
    weeklyQuestions: build24WeekSets(baseMatchSets)
  }
]

const i18n = {
  az: {
    back: '← Geri',
    pageTitle: 'K-pop oyunları',
    gameQuizTitle: 'K-pop Quiz',
    gameQuizDesc: 'K-pop qrupları, mahnıları və üzvləri haqqında biliklərini yoxla.',
    gameGuessTitle: 'K-pop Decode',
    gameGuessDesc: 'Emojilərə və ipuclarına baxaraq düzgün qrupu tap.',
    gameMatchTitle: 'K-pop Match',
    gameMatchDesc: 'Üzvləri, mahnıları və fandomları uyğun qrupla əlaqələndir.',
    loadingGroups: 'Fan qrupların yüklənir...',
    loginRequiredTitle: 'K-pop oyunları',
    loginRequiredMsg: 'K-pop Oyunlarına daxil olmaq üçün zəhmət olmasa hesabına daxil ol.',
    loadGroupsError: 'Fan qruplarını yükləmək mümkün olmadı. Zəhmət olmasa yenidən cəhd et.',
    noGroupTitle: 'K-pop oyunları',
    noGroupMsg: 'Oyunlarda iştirak etmək üçün əvvəlcə bir fan qrupuna qoşulmalısan.',
    weeklyScoreLabel: 'Bu həftənin xalları',
    weeklyRuleText: 'Üç oyun birlikdə oynanılır, həftəlik xal təyin olunur və həftədə bir dəfə onunla oynanılır.',
    chooseGame: 'Oyunu seç',
    pointsUnit: 'xal',
    bestScoreLabel: 'Ən yüksək xal',
    completedWeek: 'Bu həftə tamamlanıb',
    yourScoreLabel: 'Sənin xalın',
    startGame: 'Oyuna başla',
    backToGames: '← Oyunlara qayıt',
    questionOf: (idx, total) => `Sual ${idx} / ${total}`,
    currentScore: (pts) => `Cari xal: ${pts} xal`,
    savingScore: 'Xal yadda saxlanılır...',
    finishGame: 'Oyunu bitir',
    nextQuestion: 'Növbəti sual',
    nextGameBtn: 'Növbəti oyuna keç',
    confirmAndGoBtn: 'Təsdiqlə və Xallar/Bonuslara keç',
    allThreeCompletedTitle: 'Bütün 3 oyun tamamlandı!',
    totalWeeklyEarned: (pts) => `Ümumi həftəlik xalın: ${pts} / ${MAX_WEEKLY_SCORE}`,
    gameCompletedTitle: 'Oyun tamamlandı!',
    gameCompletedWeekNote: 'Bu oyunu cari həftə üçün tamamladın.',
    alreadyPlayedError: 'Bu oyunu bu həftə artıq tamamlamısan.'
  },
  en: {
    back: '← Back',
    pageTitle: 'K-pop games',
    gameQuizTitle: 'K-pop Quiz',
    gameQuizDesc: 'Test your knowledge about K-pop groups, songs, and members.',
    gameGuessTitle: 'K-pop Decode',
    gameGuessDesc: 'Find the right group by looking at clues and hints.',
    gameMatchTitle: 'K-pop Match',
    gameMatchDesc: 'Match members, songs, and fandoms with their groups.',
    loadingGroups: 'Loading your fan groups...',
    loginRequiredTitle: 'K-pop games',
    loginRequiredMsg: 'Please log in to access K-pop Games.',
    loadGroupsError: 'Could not load your fan groups. Please try again.',
    noGroupTitle: 'K-pop games',
    noGroupMsg: 'You need to join a fan group before accessing the games.',
    weeklyScoreLabel: "This week's points",
    weeklyRuleText: 'All three games are played together, weekly points are assigned, and it is played once a week.',
    chooseGame: 'Choose a Game',
    pointsUnit: 'points',
    bestScoreLabel: 'Best score',
    completedWeek: 'Completed this week',
    yourScoreLabel: 'Your score',
    startGame: 'Start Game',
    backToGames: '← Back to Games',
    questionOf: (idx, total) => `Question ${idx} of ${total}`,
    currentScore: (pts) => `Current score: ${pts} points`,
    savingScore: 'Saving score...',
    finishGame: 'Finish Game',
    nextQuestion: 'Next Question',
    nextGameBtn: 'Go to Next Game',
    confirmAndGoBtn: 'Confirm & Go to Points & Bonuses',
    allThreeCompletedTitle: 'All 3 games completed!',
    totalWeeklyEarned: (pts) => `Total weekly points: ${pts} / ${MAX_WEEKLY_SCORE}`,
    gameCompletedTitle: 'Game Completed!',
    gameCompletedWeekNote: 'You have completed this game for the current week.',
    alreadyPlayedError: 'You have already completed this game this week.'
  },
  ko: {
    back: '← 뒤로',
    pageTitle: '케이팝 게임',
    gameQuizTitle: '케이팝 퀴즈',
    gameQuizDesc: '케이팝 그룹, 노래, 멤버에 대한 지식을 테스트해 보세요.',
    gameGuessTitle: '케이팝 디코드',
    gameGuessDesc: '단서와 힌트를 보고 알맞은 그룹을 맞혀 보세요.',
    gameMatchTitle: '케이팝 매치',
    gameMatchDesc: '멤버, 노래, 팬덤을 알맞은 그룹과 연결해 보세요.',
    loadingGroups: '팬 그룹을 불러오는 중...',
    loginRequiredTitle: '케이팝 게임',
    loginRequiredMsg: '케이팝 게임을 이용하려면 로그인해 주세요.',
    loadGroupsError: '팬 그룹을 불러올 수 없습니다. 다시 시도해 주세요.',
    noGroupTitle: '케이팝 게임',
    noGroupMsg: '게임을 이용하려면 먼저 팬 그룹에 가입해야 합니다.',
    weeklyScoreLabel: '이번 주 점수',
    weeklyRuleText: '세 가지 게임을 함께 플레이하며, 주간 점수가 부여되고 주 1회 플레이합니다.',
    chooseGame: '게임 선택',
    pointsUnit: '점',
    bestScoreLabel: '최고 점수',
    completedWeek: '이번 주 완료됨',
    yourScoreLabel: '내 점수',
    startGame: '게임 시작',
    backToGames: '← 게임 목록으로',
    questionOf: (idx, total) => `문제 ${idx} / ${total}`,
    currentScore: (pts) => `현재 점수: ${pts}점`,
    savingScore: '점수 저장 중...',
    finishGame: '게임 종료',
    nextQuestion: '다음 문제',
    nextGameBtn: '다음 게임으로 이동',
    confirmAndGoBtn: '확인 및 포인트/보너스로 이동',
    allThreeCompletedTitle: '3개 게임 모두 완료!',
    totalWeeklyEarned: (pts) => `이번 주 총점: ${pts} / ${MAX_WEEKLY_SCORE}`,
    gameCompletedTitle: '게임 완료!',
    gameCompletedWeekNote: '이번 주 게임을 완료했습니다.',
    alreadyPlayedError: '이번 주에 이미 이 게임을 완료했습니다.'
  },
  es: {
    back: '← Atrás',
    pageTitle: 'Juegos de K-pop',
    gameQuizTitle: 'Quiz de K-pop',
    gameQuizDesc: 'Pon a prueba tus conocimientos sobre grupos, canciones y miembros de K-pop.',
    gameGuessTitle: 'Decodifica K-pop',
    gameGuessDesc: 'Descubre el grupo correcto leyendo las pistas.',
    gameMatchTitle: 'Empareja K-pop',
    gameMatchDesc: 'Relaciona miembros, canciones y fandoms con su grupo.',
    loadingGroups: 'Cargando tus grupos de fans...',
    loginRequiredTitle: 'Juegos de K-pop',
    loginRequiredMsg: 'Inicia sesión para acceder a los juegos de K-pop.',
    loadGroupsError: 'No se pudieron cargar tus grupos de fans. Inténtalo de nuevo.',
    noGroupTitle: 'Juegos de K-pop',
    noGroupMsg: 'Debes unirte a un grupo de fans antes de acceder a los juegos.',
    weeklyScoreLabel: 'Puntos de esta semana',
    weeklyRuleText: 'Los tres juegos se juegan juntos, se asignan puntos semanales y se juega una vez por semana.',
    chooseGame: 'Elige un juego',
    pointsUnit: 'puntos',
    bestScoreLabel: 'Mejor puntuación',
    completedWeek: 'Completado esta semana',
    yourScoreLabel: 'Tu puntuación',
    startGame: 'Empezar juego',
    backToGames: '← Volver a juegos',
    questionOf: (idx, total) => `Pregunta ${idx} de ${total}`,
    currentScore: (pts) => `Puntuación actual: ${pts} puntos`,
    savingScore: 'Guardando puntuación...',
    finishGame: 'Terminar juego',
    nextQuestion: 'Siguiente pregunta',
    nextGameBtn: 'Ir al siguiente juego',
    confirmAndGoBtn: 'Confirmar e ir a Puntos y Bonos',
    allThreeCompletedTitle: '¡Los 3 juegos completados!',
    totalWeeklyEarned: (pts) => `Puntos semanales totales: ${pts} / ${MAX_WEEKLY_SCORE}`,
    gameCompletedTitle: '¡Juego completado!',
    gameCompletedWeekNote: 'Has completado este juego para la semana actual.',
    alreadyPlayedError: 'Ya completaste este juego esta semana.'
  },
  ru: {
    back: '← Назад',
    pageTitle: 'K-pop игры',
    gameQuizTitle: 'K-pop викторина',
    gameQuizDesc: 'Проверь свои знания о K-pop группах, песнях и участниках.',
    gameGuessTitle: 'Угадай группу',
    gameGuessDesc: 'Прочитай подсказки и определи правильную K-pop группу.',
    gameMatchTitle: 'Подбери группу',
    gameMatchDesc: 'Соотнеси участников, песни и фандомы с нужной группой.',
    loadingGroups: 'Загрузка ваших фан-групп...',
    loginRequiredTitle: 'K-pop игры',
    loginRequiredMsg: 'Войдите в аккаунт, чтобы получить доступ к K-pop играм.',
    loadGroupsError: 'Не удалось загрузить фан-группы. Попробуйте ещё раз.',
    noGroupTitle: 'K-pop игры',
    noGroupMsg: 'Чтобы играть, сначала вступите в фан-группу.',
    weeklyScoreLabel: 'Очки за эту неделю',
    weeklyRuleText: 'Все три игры проходят вместе, назначаются еженедельные очки и играются раз в неделю.',
    chooseGame: 'Выберите игру',
    pointsUnit: 'очков',
    bestScoreLabel: 'Лучший результат',
    completedWeek: 'Пройдено на этой неделе',
    yourScoreLabel: 'Ваш счёт',
    startGame: 'Начать игру',
    backToGames: '← Назад к играм',
    questionOf: (idx, total) => `Вопрос ${idx} из ${total}`,
    currentScore: (pts) => `Текущий счёт: ${pts} очков`,
    savingScore: 'Сохранение очков...',
    finishGame: 'Завершить игру',
    nextQuestion: 'Следующий вопрос',
    nextGameBtn: 'Перейти к следующей игре',
    confirmAndGoBtn: 'Подтвердить и перейти к Очкам и Бонусам',
    allThreeCompletedTitle: 'Все 3 игры завершены!',
    totalWeeklyEarned: (pts) => `Всего очков за неделю: ${pts} / ${MAX_WEEKLY_SCORE}`,
    gameCompletedTitle: 'Игра завершена!',
    gameCompletedWeekNote: 'Вы завершили эту игру на текущей неделе.',
    alreadyPlayedError: 'Вы уже прошли эту игру на этой неделе.'
  }
}

const detectLanguage = () => {
  const selectEl = document.querySelector('select.language-select, select[aria-label*="language" i], select')
  const candidates = [
    selectEl?.value,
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

const getWeekInfo = () => {
  const now = new Date()
  const monday = new Date(now)
  const day = monday.getDay()

  monday.setDate(monday.getDate() - (day === 0 ? 6 : day - 1))
  monday.setHours(0, 0, 0, 0)

  const year = monday.getFullYear()
  const month = String(monday.getMonth() + 1).padStart(2, '0')
  const date = String(monday.getDate()).padStart(2, '0')
  const weekKey = `${year}-${month}-${date}`

  const anchor = new Date(2026, 10, 16)
  const weekNumber = Math.max(
    0,
    Math.floor((monday.getTime() - anchor.getTime()) / (7 * 24 * 60 * 60 * 1000))
  )

  const setIndex = weekNumber % TOTAL_WEEKS_CYCLE
  return { weekKey, setIndex }
}

const LOCAL_SCORES_KEY = 'kpop_world_weekly_scores_v1'

const readLocalScores = (userId) => {
  try {
    const raw = JSON.parse(localStorage.getItem(LOCAL_SCORES_KEY) || '{}')
    return Array.isArray(raw[userId]) ? raw[userId] : []
  } catch {
    return []
  }
}

const writeLocalScore = (userId, entry) => {
  try {
    const raw = JSON.parse(localStorage.getItem(LOCAL_SCORES_KEY) || '{}')
    const list = Array.isArray(raw[userId]) ? raw[userId] : []
    const filtered = list.filter(
      item => !(item.week_key === entry.week_key && item.game_id === entry.game_id)
    )
    filtered.push(entry)
    raw[userId] = filtered
    localStorage.setItem(LOCAL_SCORES_KEY, JSON.stringify(raw))
  } catch {}
}

const buildGameData = (rows) => {
  const data = {
    totalPoints: 0,
    bestScores: {},
    weeklyAttempts: {}
  }

  ;(rows || []).forEach(row => {
    const points = Number(row.score) || 0
    data.totalPoints += points
    data.bestScores[row.game_id] = Math.max(data.bestScores[row.game_id] || 0, points)

    if (!data.weeklyAttempts[row.week_key]) {
      data.weeklyAttempts[row.week_key] = {}
    }
    data.weeklyAttempts[row.week_key][row.game_id] = points
  })

  return data
}

const styles = `
.games-page {
  min-height: 100vh;
  padding: 36px 4% 70px;
  background: #f7f3fc;
  color: #354c42;
}
.games-container {
  max-width: 1180px;
  margin: 0 auto;
}
.games-top-back {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: 12px;
  background: #285943;
  color: #ffffff;
  font-size: 19px;
  font-weight: 800;
  padding: 14px 28px;
  margin-left: -24px;
  margin-bottom: 18px;
  cursor: pointer;
  transition: transform 0.15s ease, background 0.2s ease;
}
.games-top-back:hover {
  background: #1d4532;
  transform: translateX(-2px);
}
.games-header {
  text-align: center;
  margin-bottom: 34px;
}
.games-header h1 {
  font-size: clamp(46px, 5.4vw, 72px);
  font-weight: 900;
  letter-spacing: -0.5px;
  line-height: 1.15;
  margin: 0;
  color: #354c42;
}
.games-weekly-box {
  background: #ffffff;
  border-radius: 18px;
  padding: 28px 32px;
  margin-bottom: 34px;
  box-shadow: 0 6px 22px rgba(70, 50, 90, 0.08);
  text-align: center;
}
.games-weekly-title {
  margin: 0 0 12px;
  font-size: 26px;
  font-weight: 800;
  color: #354c42;
}
.games-weekly-rule {
  margin: 0;
  font-size: 20px;
  font-weight: 700;
  line-height: 1.6;
  color: #285943;
}
.games-choose-heading {
  margin: 0 0 22px;
  font-size: 28px;
  font-weight: 800;
  color: #354c42;
}
.games-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
}
@keyframes cardWaveSway {
  0% { transform: translate3d(0, -10px, 0) rotate(0deg); }
  25% { transform: translate3d(7px, -12px, 0) rotate(0.7deg); }
  50% { transform: translate3d(0, -9px, 0) rotate(0deg); }
  75% { transform: translate3d(-7px, -12px, 0) rotate(-0.7deg); }
  100% { transform: translate3d(0, -10px, 0) rotate(0deg); }
}
@keyframes waterRippleWave {
  0% { transform: translate(-50%, -50%) scale(0.15); opacity: 0.72; }
  100% { transform: translate(-50%, -50%) scale(2.8); opacity: 0; }
}
.game-card {
  position: relative;
  overflow: hidden;
  background: #3b1863;
  border: 1px solid #53258a;
  border-radius: 18px;
  padding: 30px 26px;
  box-shadow: 0 10px 26px rgba(42, 16, 74, 0.18);
  color: #ffffff;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
}
.game-card::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 240px;
  height: 240px;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    rgba(233, 213, 255, 0.34) 0%,
    rgba(192, 132, 252, 0.16) 45%,
    rgba(255, 255, 255, 0) 72%
  );
  transform: translate(-50%, -50%) scale(0.15);
  opacity: 0;
  pointer-events: none;
  z-index: 0;
}
.game-card::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(
    115deg,
    transparent 20%,
    rgba(255, 255, 255, 0.14) 50%,
    transparent 80%
  );
  transform: translateX(-120%);
  transition: transform 0.65s ease;
  pointer-events: none;
  z-index: 0;
}
.game-card > * {
  position: relative;
  z-index: 1;
}
.game-card:hover {
  border-color: #c084fc;
  box-shadow: 0 22px 44px rgba(59, 24, 99, 0.38), 0 0 0 2px rgba(192, 132, 252, 0.25);
  animation: cardWaveSway 1.5s ease-in-out infinite;
}
.game-card:hover::before {
  animation: waterRippleWave 1.4s cubic-bezier(0.22, 1, 0.36, 1) infinite;
}
.game-card:hover::after {
  transform: translateX(120%);
}
.game-card h3 {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0 0 14px;
  color: #ffffff;
  font-size: 26px;
  font-weight: 800;
}
.game-sticker {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 26px;
  line-height: 1;
}
.game-card p {
  color: #ffffff;
  line-height: 1.6;
  margin: 0 0 14px;
  font-size: 18px;
}
.game-card-points {
  color: #ffffff !important;
  font-weight: 800;
  font-size: 20px !important;
  margin-top: 6px !important;
}
.game-card-best {
  color: #ffffff !important;
  font-size: 18px !important;
  font-weight: 600;
}
.game-button {
  width: 100%;
  border: none;
  border-radius: 10px;
  padding: 15px 20px;
  margin-top: 18px;
  background: #ffffff;
  color: #3b1863;
  font-size: 18px;
  font-weight: 800;
  text-decoration: underline;
  text-decoration-color: #3b1863;
  text-decoration-thickness: 2px;
  text-underline-offset: 4px;
  cursor: pointer;
  transition: transform 0.15s ease, background 0.2s ease, opacity 0.2s ease;
}
.game-button:hover {
  background: #f3ecff;
  transform: translateY(-1px);
}
.game-button:disabled {
  opacity: 0.55;
  cursor: not-allowed;
  transform: none;
}
.games-panel {
  background: #ffffff;
  border-radius: 18px;
  padding: 28px;
  margin-bottom: 25px;
  box-shadow: 0 5px 20px rgba(70, 50, 90, 0.07);
}
.games-score {
  background: #f4eefc;
  border: 1px solid #dfd0f3;
  border-radius: 12px;
  padding: 18px;
  margin-top: 18px;
  color: #354c42;
  font-size: 17px;
}
.games-score strong {
  color: #3b1863;
}
.game-question {
  font-size: 21px;
  line-height: 1.5;
  margin: 22px 0;
  color: #354c42;
}
.game-option {
  display: block;
  width: 100%;
  padding: 14px;
  margin: 10px 0;
  border: 1px solid #ded3eb;
  border-radius: 10px;
  background: #ffffff;
  color: #354c42;
  text-align: left;
  font-size: 15px;
  cursor: pointer;
}
.game-option:hover {
  background: #f2edf9;
}
.game-option.selected {
  border: 2px solid #3b1863;
  background: #f3ecff;
}
.games-back {
  border: none;
  background: transparent;
  color: #3b1863;
  font-size: 16px;
  font-weight: 700;
  text-decoration: underline;
  text-underline-offset: 3px;
  cursor: pointer;
  margin-bottom: 15px;
  padding: 5px 0;
}
.games-message {
  padding: 18px;
  background: #ffffff;
  border-radius: 12px;
  color: #4b3b5c;
  margin: 20px 0;
  font-size: 17px;
}
.games-action-btn {
  display: inline-block;
  border: none;
  border-radius: 12px;
  padding: 15px 24px;
  margin-top: 16px;
  background: #285943;
  color: #ffffff;
  font-size: 17px;
  font-weight: 800;
  cursor: pointer;
}
.games-action-btn:hover {
  background: #1d4532;
}
@media (max-width: 900px) {
  .games-grid { grid-template-columns: 1fr; }
}
@media (max-width: 600px) {
  .games-page { padding: 28px 5% 55px; }
  .games-top-back { margin-left: 0; font-size: 16px; padding: 11px 20px; }
  .games-weekly-rule { font-size: 17px; }
  .game-card h3 { font-size: 22px; }
  .game-card p, .game-card-best { font-size: 16px !important; }
  .game-button { font-size: 16px; }
  .games-panel, .games-weekly-box { padding: 20px; }
}
`

function Games() {
  const navigate = useNavigate()
  const [lang, setLang] = useState(detectLanguage)
  const [user, setUser] = useState(null)
  const [groups, setGroups] = useState([])
  const [selectedGroup, setSelectedGroup] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [scoreError, setScoreError] = useState('')
  const [savingScore, setSavingScore] = useState(false)
  const [activeGame, setActiveGame] = useState(null)
  const [questionIndex, setQuestionIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState('')
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)
  const [allCompletedBanner, setAllCompletedBanner] = useState(false)
  const [gameData, setGameData] = useState({
    totalPoints: 0,
    bestScores: {},
    weeklyAttempts: {}
  })

  const t = i18n[lang] || i18n.az
  const { weekKey, setIndex } = getWeekInfo()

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

  const loadScoresForUser = async (currentUser, groupId) => {
    if (!currentUser) {
      setGameData({ totalPoints: 0, bestScores: {}, weeklyAttempts: {} })
      return
    }

    const localRows = readLocalScores(currentUser.id)
    let combinedRows = [...localRows]

    try {
      let query = supabase
        .from('game_scores')
        .select('game_id, week_key, score')
        .eq('user_id', currentUser.id)

      if (groupId) {
        query = query.eq('group_id', groupId)
      }

      const { data, error: scoresError } = await query
      if (!scoresError && Array.isArray(data) && data.length > 0) {
        const map = new Map()
        for (const r of localRows) {
          map.set(`${r.week_key}_${r.game_id}`, r)
        }
        for (const r of data) {
          map.set(`${r.week_key}_${r.game_id}`, r)
        }
        combinedRows = Array.from(map.values())
      }
    } catch {}

    setGameData(buildGameData(combinedRows))
  }

  useEffect(() => {
    let mounted = true

    const loadAccess = async () => {
      setLoading(true)
      setError('')

      try {
        const {
          data: { user: currentUser },
          error: authError
        } = await supabase.auth.getUser()

        if (authError) throw authError

        if (!currentUser) {
          if (mounted) {
            setUser(null)
            setGroups([])
            setSelectedGroup('')
          }
          return
        }

        let accessibleGroups = []
        try {
          const { data: allGroups } = await supabase
            .from('fan_groups')
            .select('id, name, created_by')

          const { data: memberships } = await supabase
            .from('fan_group_members')
            .select('group_id')
            .eq('user_id', currentUser.id)

          const memberIds = (memberships || []).map(m => m.group_id)
          const filtered = (allGroups || []).filter(
            g => memberIds.includes(g.id) || g.created_by === currentUser.id
          )
          if (filtered.length > 0) {
            accessibleGroups = filtered
          } else if (Array.isArray(allGroups) && allGroups.length > 0) {
            accessibleGroups = [allGroups[0]]
          }
        } catch {}

        if (mounted) {
          setUser(currentUser)
          setGroups(accessibleGroups)
          const gId = accessibleGroups[0]?.id || ''
          setSelectedGroup(gId)
          await loadScoresForUser(currentUser, gId)
        }
      } catch (err) {
        console.error('Games access error:', err)
        if (mounted) {
          setError(t.loadGroupsError)
        }
      } finally {
        if (mounted) setLoading(false)
      }
    }

    loadAccess()
    return () => { mounted = false }
  }, [t.loadGroupsError])

  const currentWeekAttempts = gameData.weeklyAttempts[weekKey] || {}

  const saveGameScore = async (gameId, newScore) => {
    if (!user) return false

    setSavingScore(true)
    setScoreError('')

    const entry = {
      user_id: user.id,
      group_id: selectedGroup || null,
      game_id: gameId,
      week_key: weekKey,
      score: Number(newScore) || 0
    }

    try {
      const payload = {
        user_id: user.id,
        game_id: gameId,
        week_key: weekKey,
        score: Number(newScore) || 0
      }
      if (!selectedGroup || selectedGroup === 'default-group') {
        setScoreError(t.loadGroupsError)
        setSavingScore(false)
        return false
      }
      payload.group_id = selectedGroup

      const { error: insertError } = await supabase
        .from('game_scores')
        .insert(payload)

      if (insertError) {
        setScoreError(insertError.message)
        setSavingScore(false)
        return false
      }
    } catch (saveError) {
      setScoreError(saveError.message || 'Score could not be saved')
      setSavingScore(false)
      return false
    }

    writeLocalScore(user.id, entry)
    await loadScoresForUser(user, selectedGroup)
    setSavingScore(false)
    return true
  }

  const launchGameByIndex = (idx) => {
    const targetGame = games[idx]
    if (!targetGame) return

    setScoreError('')
    setAllCompletedBanner(false)
    setActiveGame({
      ...targetGame,
      questions: targetGame.weeklyQuestions[setIndex]
    })
    setQuestionIndex(0)
    setSelectedAnswer('')
    setScore(0)
    setFinished(false)
  }

  const startGame = game => {
    const idx = games.findIndex(g => g.id === game.id)
    if (idx === -1) return
    launchGameByIndex(idx)
  }

  const submitAnswer = async () => {
    if (!selectedAnswer || !activeGame || savingScore) return

    const currentQuestion = activeGame.questions[questionIndex]
    const updatedScore =
      score + (selectedAnswer === currentQuestion.answer ? POINTS_PER_QUESTION : 0)

    if (questionIndex === activeGame.questions.length - 1) {
      const saved = await saveGameScore(activeGame.id, updatedScore)
      if (!saved) return
      setScore(updatedScore)
      setFinished(true)
      return
    }

    setScore(updatedScore)
    setQuestionIndex(questionIndex + 1)
    setSelectedAnswer('')
  }

  const currentGameIndex = activeGame ? games.findIndex(g => g.id === activeGame.id) : -1
  const hasNextGame = currentGameIndex >= 0 && currentGameIndex < games.length - 1

  const handleAfterGameFinished = () => {
    if (hasNextGame) {
      launchGameByIndex(currentGameIndex + 1)
    } else {
      setActiveGame(null)
      setFinished(false)
      setAllCompletedBanner(true)
    }
  }

  const weeklyScore = Object.values(currentWeekAttempts).reduce(
    (total, value) => total + value,
    0
  )

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1)
    } else {
      navigate('/')
    }
  }

  if (loading) {
    return (
      <div className="games-page">
        <style>{styles}</style>
        <div className="games-container">
          <button type="button" className="games-top-back" onClick={handleBack}>
            {t.back}
          </button>
          <div className="games-message">{t.loadingGroups}</div>
        </div>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="games-page">
        <style>{styles}</style>
        <div className="games-container">
          <button type="button" className="games-top-back" onClick={handleBack}>
            {t.back}
          </button>
          <div className="games-header">
            <h1>🎮 {t.loginRequiredTitle}</h1>
          </div>
          <div className="games-message">{t.loginRequiredMsg}</div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="games-page">
        <style>{styles}</style>
        <div className="games-container">
          <button type="button" className="games-top-back" onClick={handleBack}>
            {t.back}
          </button>
          <div className="games-header">
            <h1>🎮 {t.pageTitle}</h1>
          </div>
          <div className="games-message">{error}</div>
        </div>
      </div>
    )
  }

  if (groups.length === 0) {
    return (
      <div className="games-page">
        <style>{styles}</style>
        <div className="games-container">
          <button type="button" className="games-top-back" onClick={handleBack}>
            {t.back}
          </button>
          <div className="games-header">
            <h1>🎮 {t.noGroupTitle}</h1>
          </div>
          <div className="games-message">{t.noGroupMsg}</div>
        </div>
      </div>
    )
  }

  const currentQuestion = activeGame?.questions[questionIndex]

  return (
    <div className="games-page">
      <style>{styles}</style>

      <div className="games-container">
        <button type="button" className="games-top-back" onClick={handleBack}>
          {t.back}
        </button>

        <div className="games-header">
          <h1>🎮 {t.pageTitle}</h1>
        </div>

        {!activeGame ? (
          <>
            <div className="games-weekly-box">
              <p className="games-weekly-title">
                {t.weeklyScoreLabel}: {`${weeklyScore}/${MAX_WEEKLY_SCORE}`}
              </p>
              <p className="games-weekly-rule">{t.weeklyRuleText}</p>
              {scoreError && <div className="games-message">{scoreError}</div>}

              {allCompletedBanner && (
                <div className="games-score">
                  <h3>{t.allThreeCompletedTitle}</h3>
                  <p>
                    <strong>{t.totalWeeklyEarned(weeklyScore)}</strong>
                  </p>
                  <button
                    type="button"
                    className="games-action-btn"
                    onClick={() => navigate('/points-bonuses')}
                  >
                    {t.confirmAndGoBtn}
                  </button>
                </div>
              )}
            </div>

            <h2 className="games-choose-heading">{t.chooseGame}</h2>

            <div className="games-grid">
              {games.map(game => {
                const alreadyPlayed = currentWeekAttempts[game.id] !== undefined

                return (
                  <div className="game-card" key={game.id}>
                    <div>
                      <h3>
                        <span className="game-sticker" aria-hidden="true">{game.badge}</span>
                        <span>{t[game.titleKey]}</span>
                      </h3>
                      <p>{t[game.descKey]}</p>
                      <p className="game-card-points">
                        {MAX_GAME_SCORE} {t.pointsUnit}
                      </p>
                      <p className="game-card-best">
                        {t.bestScoreLabel}: {gameData.bestScores[game.id] || 0}/{MAX_GAME_SCORE}
                      </p>
                    </div>

                    {alreadyPlayed ? (
                      <div className="games-score">
                        <strong>{t.completedWeek}</strong>
                        <p>
                          {t.yourScoreLabel}: {currentWeekAttempts[game.id]}/{MAX_GAME_SCORE}
                        </p>
                      </div>
                    ) : (
                      <button
                        type="button"
                        className="game-button"
                        onClick={() => startGame(game)}
                      >
                        {t.startGame}
                      </button>
                    )}
                  </div>
                )
              })}
            </div>
          </>
        ) : (
          <div className="games-panel">
            <button
              type="button"
              className="games-back"
              disabled={savingScore}
              onClick={() => setActiveGame(null)}
            >
              {t.backToGames}
            </button>

            <h2>
              {activeGame.badge} {t[activeGame.titleKey]}
            </h2>

            {!finished ? (
              <>
                <p>
                  {t.questionOf(questionIndex + 1, activeGame.questions.length)}
                </p>

                <div className="games-score">
                  <strong>{t.currentScore(score)}</strong>
                </div>

                <h3 className="game-question">
                  {currentQuestion.question}
                </h3>

                {currentQuestion.options.map(option => (
                  <button
                    type="button"
                    key={option}
                    className={`game-option ${
                      selectedAnswer === option ? 'selected' : ''
                    }`}
                    disabled={savingScore}
                    onClick={() => setSelectedAnswer(option)}
                  >
                    {option}
                  </button>
                ))}

                {scoreError && (
                  <div className="games-message">{scoreError}</div>
                )}

                <button
                  type="button"
                  className="game-button"
                  disabled={!selectedAnswer || savingScore}
                  onClick={submitAnswer}
                >
                  {savingScore
                    ? t.savingScore
                    : questionIndex === activeGame.questions.length - 1
                      ? t.finishGame
                      : t.nextQuestion}
                </button>
              </>
            ) : (
              <div className="games-score">
                <h2>{t.gameCompletedTitle}</h2>
                <p>
                  {t.yourScoreLabel}: <strong>{score}/{MAX_GAME_SCORE} {t.pointsUnit}</strong>
                </p>
                <p>
                  {t.bestScoreLabel}: <strong>{gameData.bestScores[activeGame.id] || score}/{MAX_GAME_SCORE}</strong>
                </p>
                <p>{t.gameCompletedWeekNote}</p>
                <button
                  type="button"
                  className="games-action-btn"
                  onClick={handleAfterGameFinished}
                >
                  {hasNextGame ? t.nextGameBtn : t.confirmAndGoBtn}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default Games
