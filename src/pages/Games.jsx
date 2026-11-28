
import { useEffect, useState } from 'react'
import { supabase } from '../supabaseClient'

const languages = {
  az: {
    title: '🎮 K-pop Oyunları',
    subtitle: 'Fan qrupunu seç və üç fərqli K-pop oyununu oyna.',
    selectGroup: 'Fan qrupunu seç',
    groupInfo: 'Oyunlarda iştirak etmək üçün fan qrupunun üzvü olmalısan.',
    chooseGroup: '-- Fan qrupunu seç --',
    chooseGame: 'Oyun seç',
    weeklyPoints: 'Bu həftənin xalları',
    eachGame: 'Hər oyun həftədə yalnız bir dəfə oynana bilər.',
    play: 'Oyuna başla',
    completed: 'Bu həftə tamamlanıb',
    yourScore: 'Xalın',
    question: 'Sual',
    currentScore: 'Cari xal',
    next: 'Növbəti sual',
    finish: 'Oyunu bitir',
    saving: 'Xallar yadda saxlanılır...',
    gameCompleted: 'Oyun tamamlandı!',
    backGames: '← Oyunlara qayıt',
    login: 'K-pop oyunlarına daxil olmaq üçün hesabına giriş et.',
    noGroups: 'Oyunlara daxil olmaq üçün əvvəlcə fan qrupuna qoşul.',
    loading: 'Fan qrupları yüklənir...',
    loadingPoints: 'Xallar yüklənir...',
    loadError: 'Fan qruplarını yükləmək mümkün olmadı.',
    scoreLoadError: 'Xalları yükləmək mümkün olmadı. Səhifəni yenilə.',
    scoreSaveError: 'Xal yadda saxlanılmadı. Yenidən cəhd et.',
    alreadyPlayed: 'Bu oyunu bu həftə artıq tamamlamısan.',
    quizTitle: 'K-pop Quiz',
    quizDescription: 'K-pop qrupları, mahnıları və üzvləri haqqında biliklərini yoxla.',
    decodeTitle: 'K-pop Decode',
    decodeDescription: 'Emojilərə və ipuclarına baxaraq düzgün qrupu tap.',
    matchTitle: 'K-pop Match',
    matchDescription: 'Üzvləri, mahnıları və fandomları uyğun qrupla əlaqələndir.',
    quizSong: 'Bu mahnını hansı qrup ifa edir: {value}?',
    quizMember: '{value} hansı qrupun üzvüdür?',
    quizFandom: '{value} fandom adı hansı qrupa aiddir?',
    quizYear: 'Bu qrup hansı ildə debüt edib: {value}?',
    quizCompany: '{value} qrupu hansı şirkətlə əlaqəlidir?',
    decodeSong: '🎵 {value} mahnısının ifaçısı olan qrupu tap.',
    decodeMember: '👤 {value} üzvünün olduğu qrupu tap.',
    decodeFandom: '💚 {value} fandomunun sevimli qrupunu tap.',
    decodeEmoji: '{emoji} Bu ipuclarına əsasən qrupu tap: {value}',
    matchMember: '👤 {value} üzvünü düzgün qrupla uyğunlaşdır.',
    matchSong: '🎵 {value} mahnısını düzgün qrupla uyğunlaşdır.',
    matchFandom: '💚 {value} fandomunu düzgün qrupla uyğunlaşdır.',
    matchCompany: '🏢 {value} şirkəti ilə əlaqəli qrupu tap.',
    matchYear: '📅 {value} ilində debüt edən qrupu tap.',
    backHome: '← Geri',
    points: 'xal',
    outOf: 'üzərindən',
    completedInfo: 'Bu həftə bu oyunu artıq tamamlamısan.',
    weeklyMaximum: '300',
    gameMaximum: '100',
    noGroupAccess: 'Fan Groups bölməsindən bir qrupa qoşul.',
    questionCount: 'Sual {current} / {total}'
  },

  en: {
    title: '🎮 K-pop Games',
    subtitle: 'Choose your fan group and enjoy three different K-pop games.',
    selectGroup: 'Select Your Fan Group',
    groupInfo: 'You must be a member of a fan group to play.',
    chooseGroup: '-- Choose your fan group --',
    chooseGame: 'Choose a Game',
    weeklyPoints: "This week's points",
    eachGame: 'Each game can be played only once per week.',
    play: 'Play Game',
    completed: 'Completed this week',
    yourScore: 'Your score',
    question: 'Question',
    currentScore: 'Current score',
    next: 'Next Question',
    finish: 'Finish Game',
    saving: 'Saving score...',
    gameCompleted: 'Game Completed!',
    backGames: '← Back to Games',
    login: 'Please log in to access K-pop Games.',
    noGroups: 'Join a fan group before accessing the games.',
    loading: 'Loading your fan groups...',
    loadingPoints: 'Loading your points...',
    loadError: 'Could not load your fan groups. Please try again.',
    scoreLoadError: 'Could not load your points. Please refresh the page.',
    scoreSaveError: 'Your score could not be saved. Please try again.',
    alreadyPlayed: 'You have already completed this game this week.',
    quizTitle: 'K-pop Quiz',
    quizDescription: 'Test your knowledge about K-pop groups, songs and members.',
    decodeTitle: 'K-pop Decode',
    decodeDescription: 'Use emojis and clues to identify the correct group.',
    matchTitle: 'K-pop Match',
    matchDescription: 'Match members, songs and fandoms with their groups.',
    quizSong: 'Which group performs this song: {value}?',
    quizMember: 'Which group is {value} a member of?',
    quizFandom: 'Which group has the fandom name {value}?',
    quizYear: 'In which year did this group debut: {value}?',
    quizCompany: 'Which company is associated with {value}?',
    decodeSong: '🎵 Find the group that performs {value}.',
    decodeMember: '👤 Find the group that includes {value}.',
    decodeFandom: '💚 Find the group whose fandom is {value}.',
    decodeEmoji: '{emoji} Identify the group using these clues: {value}',
    matchMember: '👤 Match member {value} with the correct group.',
    matchSong: '🎵 Match song {value} with the correct group.',
    matchFandom: '💚 Match fandom {value} with the correct group.',
    matchCompany: '🏢 Find the group associated with {value}.',
    matchYear: '📅 Find the group that debuted in {value}.',
    backHome: '← Back',
    points: 'points',
    outOf: 'out of',
    completedInfo: 'You have already completed this game this week.',
    weeklyMaximum: '300',
    gameMaximum: '100',
    noGroupAccess: 'Join a group in the Fan Groups section.',
    questionCount: 'Question {current} / {total}'
  },

  ru: {
    title: '🎮 K-pop Игры',
    subtitle: 'Выбери фан-группу и сыграй в три разные K-pop игры.',
    selectGroup: 'Выбери фан-группу',
    groupInfo: 'Чтобы играть, необходимо состоять в фан-группе.',
    chooseGroup: '-- Выбери фан-группу --',
    chooseGame: 'Выбери игру',
    weeklyPoints: 'Баллы за эту неделю',
    eachGame: 'В каждую игру можно играть только один раз в неделю.',
    play: 'Играть',
    completed: 'Завершено на этой неделе',
    yourScore: 'Твой результат',
    question: 'Вопрос',
    currentScore: 'Текущие баллы',
    next: 'Следующий вопрос',
    finish: 'Завершить игру',
    saving: 'Сохранение результата...',
    gameCompleted: 'Игра завершена!',
    backGames: '← Назад к играм',
    login: 'Войди в аккаунт, чтобы открыть K-pop игры.',
    noGroups: 'Сначала присоединись к фан-группе.',
    loading: 'Загрузка фан-групп...',
    loadingPoints: 'Загрузка баллов...',
    loadError: 'Не удалось загрузить фан-группы.',
    scoreLoadError: 'Не удалось загрузить баллы. Обнови страницу.',
    scoreSaveError: 'Не удалось сохранить результат. Попробуй снова.',
    alreadyPlayed: 'Ты уже завершил эту игру на этой неделе.',
    quizTitle: 'K-pop Викторина',
    quizDescription: 'Проверь знания о K-pop группах, песнях и участниках.',
    decodeTitle: 'K-pop Decode',
    decodeDescription: 'Угадай группу по эмодзи и подсказкам.',
    matchTitle: 'K-pop Match',
    matchDescription: 'Соедини участников, песни и фандомы с их группами.',
    quizSong: 'Какая группа исполняет песню: {value}?',
    quizMember: 'В какой группе состоит {value}?',
    quizFandom: 'Какой группе принадлежит фандом {value}?',
    quizYear: 'В каком году дебютировала группа: {value}?',
    quizCompany: 'С какой компанией связана группа {value}?',
    decodeSong: '🎵 Найди группу, исполняющую {value}.',
    decodeMember: '👤 Найди группу, в которой состоит {value}.',
    decodeFandom: '💚 Найди группу с фандомом {value}.',
    decodeEmoji: '{emoji} Определи группу по подсказкам: {value}',
    matchMember: '👤 Соедини участника {value} с правильной группой.',
    matchSong: '🎵 Соедини песню {value} с правильной группой.',
    matchFandom: '💚 Соедини фандом {value} с правильной группой.',
    matchCompany: '🏢 Найди группу, связанную с компанией {value}.',
    matchYear: '📅 Найди группу, дебютировавшую в {value} году.',
    backHome: '← Назад',
    points: 'баллов',
    outOf: 'из',
    completedInfo: 'Ты уже завершил эту игру на этой неделе.',
    weeklyMaximum: '300',
    gameMaximum: '100',
    noGroupAccess: 'Присоединись к группе в разделе Fan Groups.',
    questionCount: 'Вопрос {current} / {total}'
  },

  es: {
    title: '🎮 Juegos K-pop',
    subtitle: 'Elige tu grupo de fans y disfruta de tres juegos diferentes.',
    selectGroup: 'Selecciona tu grupo de fans',
    groupInfo: 'Debes ser miembro de un grupo de fans para jugar.',
    chooseGroup: '-- Elige tu grupo de fans --',
    chooseGame: 'Elige un juego',
    weeklyPoints: 'Puntos de esta semana',
    eachGame: 'Cada juego se puede jugar una sola vez por semana.',
    play: 'Jugar',
    completed: 'Completado esta semana',
    yourScore: 'Tu puntuación',
    question: 'Pregunta',
    currentScore: 'Puntuación actual',
    next: 'Siguiente pregunta',
    finish: 'Terminar juego',
    saving: 'Guardando puntuación...',
    gameCompleted: '¡Juego completado!',
    backGames: '← Volver a los juegos',
    login: 'Inicia sesión para acceder a los juegos K-pop.',
    noGroups: 'Únete a un grupo de fans antes de jugar.',
    loading: 'Cargando grupos de fans...',
    loadingPoints: 'Cargando puntos...',
    loadError: 'No se pudieron cargar los grupos.',
    scoreLoadError: 'No se pudieron cargar los puntos. Actualiza la página.',
    scoreSaveError: 'No se pudo guardar tu puntuación. Inténtalo de nuevo.',
    alreadyPlayed: 'Ya has completado este juego esta semana.',
    quizTitle: 'K-pop Quiz',
    quizDescription: 'Pon a prueba tus conocimientos sobre grupos, canciones y miembros.',
    decodeTitle: 'K-pop Decode',
    decodeDescription: 'Identifica el grupo usando emojis y pistas.',
    matchTitle: 'K-pop Match',
    matchDescription: 'Relaciona miembros, canciones y fandoms con sus grupos.',
    quizSong: '¿Qué grupo interpreta esta canción: {value}?',
    quizMember: '¿A qué grupo pertenece {value}?',
    quizFandom: '¿Qué grupo tiene el fandom llamado {value}?',
    quizYear: '¿En qué año debutó este grupo: {value}?',
    quizCompany: '¿Con qué empresa está relacionado {value}?',
    decodeSong: '🎵 Encuentra el grupo que interpreta {value}.',
    decodeMember: '👤 Encuentra el grupo al que pertenece {value}.',
    decodeFandom: '💚 Encuentra el grupo cuyo fandom es {value}.',
    decodeEmoji: '{emoji} Identifica el grupo con estas pistas: {value}',
    matchMember: '👤 Relaciona al miembro {value} con el grupo correcto.',
    matchSong: '🎵 Relaciona la canción {value} con el grupo correcto.',
    matchFandom: '💚 Relaciona el fandom {value} con el grupo correcto.',
    matchCompany: '🏢 Encuentra el grupo relacionado con {value}.',
    matchYear: '📅 Encuentra el grupo que debutó en {value}.',
    backHome: '← Volver',
    points: 'puntos',
    outOf: 'de',
    completedInfo: 'Ya has completado este juego esta semana.',
    weeklyMaximum: '300',
    gameMaximum: '100',
    noGroupAccess: 'Únete a un grupo en la sección Fan Groups.',
    questionCount: 'Pregunta {current} / {total}'
  },

  ko: {
    title: '🎮 케이팝 게임',
    subtitle: '팬 그룹을 선택하고 세 가지 케이팝 게임을 즐겨보세요.',
    selectGroup: '팬 그룹 선택',
    groupInfo: '게임을 하려면 팬 그룹의 회원이어야 합니다.',
    chooseGroup: '-- 팬 그룹 선택 --',
    chooseGame: '게임 선택',
    weeklyPoints: '이번 주 점수',
    eachGame: '각 게임은 일주일에 한 번만 플레이할 수 있습니다.',
    play: '게임 시작',
    completed: '이번 주 완료',
    yourScore: '내 점수',
    question: '문제',
    currentScore: '현재 점수',
    next: '다음 문제',
    finish: '게임 완료',
    saving: '점수 저장 중...',
    gameCompleted: '게임 완료!',
    backGames: '← 게임 목록으로',
    login: '케이팝 게임을 이용하려면 로그인하세요.',
    noGroups: '게임을 이용하려면 먼저 팬 그룹에 가입하세요.',
    loading: '팬 그룹 불러오는 중...',
    loadingPoints: '점수 불러오는 중...',
    loadError: '팬 그룹을 불러오지 못했습니다.',
    scoreLoadError: '점수를 불러오지 못했습니다. 페이지를 새로고침하세요.',
    scoreSaveError: '점수를 저장하지 못했습니다. 다시 시도하세요.',
    alreadyPlayed: '이번 주에 이미 이 게임을 완료했습니다.',
    quizTitle: 'K-pop 퀴즈',
    quizDescription: 'K-pop 그룹, 노래, 멤버에 관한 지식을 테스트하세요.',
    decodeTitle: 'K-pop 디코드',
    decodeDescription: '이모지와 힌트를 보고 그룹을 맞혀보세요.',
    matchTitle: 'K-pop 매치',
    matchDescription: '멤버, 노래, 팬덤을 해당 그룹과 연결하세요.',
    quizSong: '이 노래를 부른 그룹은 어디인가요: {value}?',
    quizMember: '{value}은(는) 어느 그룹의 멤버인가요?',
    quizFandom: '{value}은(는) 어느 그룹의 팬덤 이름인가요?',
    quizYear: '{value} 그룹은 몇 년에 데뷔했나요?',
    quizCompany: '{value} 그룹과 관련된 회사는 어디인가요?',
    decodeSong: '🎵 {value}을(를) 부른 그룹을 찾으세요.',
    decodeMember: '👤 {value}이(가) 속한 그룹을 찾으세요.',
    decodeFandom: '💚 {value} 팬덤의 그룹을 찾으세요.',
    decodeEmoji: '{emoji} 힌트를 보고 그룹을 맞혀보세요: {value}',
    matchMember: '👤 {value} 멤버를 올바른 그룹과 연결하세요.',
    matchSong: '🎵 {value} 노래를 올바른 그룹과 연결하세요.',
    matchFandom: '💚 {value} 팬덤을 올바른 그룹과 연결하세요.',
    matchCompany: '🏢 {value} 회사와 관련된 그룹을 찾으세요.',
    matchYear: '📅 {value}년에 데뷔한 그룹을 찾으세요.',
    backHome: '← 뒤로',
    points: '점',
    outOf: '점 만점',
    completedInfo: '이번 주에 이미 이 게임을 완료했습니다.',
    weeklyMaximum: '300',
    gameMaximum: '100',
    noGroupAccess: 'Fan Groups 섹션에서 그룹에 가입하세요.',
    questionCount: '문제 {current} / {total}'
  }
}

const facts = [
  { group: 'BTS', member: 'Jung Kook', song: 'Dynamite', fandom: 'ARMY', company: 'BIGHIT MUSIC', year: '2013', emoji: '💜🎤💣' },
  { group: 'BLACKPINK', member: 'Lisa', song: 'DDU-DU DDU-DU', fandom: 'BLINK', company: 'YG Entertainment', year: '2016', emoji: '🖤💗🌹' },
  { group: 'TWICE', member: 'Nayeon', song: 'Feel Special', fandom: 'ONCE', company: 'JYP Entertainment', year: '2015', emoji: '🍭💖9️⃣' },
  { group: 'Stray Kids', member: 'Felix', song: 'God’s Menu', fandom: 'STAY', company: 'JYP Entertainment', year: '2018', emoji: '🧭🔥8️⃣' },
  { group: 'TXT', member: 'Yeonjun', song: 'CROWN', fandom: 'MOA', company: 'BIGHIT MUSIC', year: '2019', emoji: '👑✨5️⃣' },
  { group: 'aespa', member: 'Karina', song: 'Next Level', fandom: 'MY', company: 'SM Entertainment', year: '2020', emoji: '🌐🦋4️⃣' },
  { group: 'IVE', member: 'Wonyoung', song: 'LOVE DIVE', fandom: 'DIVE', company: 'Starship Entertainment', year: '2021', emoji: '💎🪽6️⃣' },
  { group: 'ATEEZ', member: 'Hongjoong', song: 'WONDERLAND', fandom: 'ATINY', company: 'KQ Entertainment', year: '2018', emoji: '🏴‍☠️🌊8️⃣' },
  { group: 'SEVENTEEN', member: 'Hoshi', song: 'VERY NICE', fandom: 'CARAT', company: 'PLEDIS Entertainment', year: '2015', emoji: '💎💃1️⃣3️⃣' },
  { group: 'ENHYPEN', member: 'Sunghoon', song: 'Drunk-Dazed', fandom: 'ENGENE', company: 'BELIFT LAB', year: '2020', emoji: '🧛🌙7️⃣' },
  { group: 'Red Velvet', member: 'Irene', song: 'Red Flavor', fandom: 'ReVeluv', company: 'SM Entertainment', year: '2014', emoji: '🍰❤️' },
  { group: 'ITZY', member: 'Yeji', song: 'DALLA DALLA', fandom: 'MIDZY', company: 'JYP Entertainment', year: '2019', emoji: '👑⚡5️⃣' },
  { group: 'NewJeans', member: 'Hanni', song: 'Hype Boy', fandom: 'Bunnies', company: 'ADOR', year: '2022', emoji: '🐰🎧5️⃣' },
  { group: 'EXO', member: 'Baekhyun', song: 'Love Shot', fandom: 'EXO-L', company: 'SM Entertainment', year: '2012', emoji: '🌌❄️9️⃣' },
  { group: 'NCT', member: 'Taeyong', song: 'Kick It', fandom: 'NCTzen', company: 'SM Entertainment', year: '2016', emoji: '🌱🌐' },
  { group: 'LE SSERAFIM', member: 'Sakura', song: 'ANTIFRAGILE', fandom: 'FEARNOT', company: 'SOURCE MUSIC', year: '2022', emoji: '🪽🔥5️⃣' },
  { group: '(G)I-DLE', member: 'Soyeon', song: 'TOMBOY', fandom: 'NEVERLAND', company: 'Cube Entertainment', year: '2018', emoji: '👑🎨5️⃣' },
  { group: 'BABYMONSTER', member: 'Ahyeon', song: 'DRIP', fandom: 'MONSTIEZ', company: 'YG Entertainment', year: '2023', emoji: '👶👾7️⃣' },
  { group: 'TREASURE', member: 'Jihoon', song: 'JIKJIN', fandom: 'TREASURE MAKER', company: 'YG Entertainment', year: '2020', emoji: '💎🔍' },
  { group: 'MAMAMOO', member: 'Hwasa', song: 'HIP', fandom: 'MooMoo', company: 'RBW', year: '2014', emoji: '🌙🎙️4️⃣' }
]

const gameDefinitions = [
  {
    id: 'quiz',
    titleKey: 'quizTitle',
    descriptionKey: 'quizDescription'
  },
  {
    id: 'decode',
    titleKey: 'decodeTitle',
    descriptionKey: 'decodeDescription'
  },
  {
    id: 'match',
    titleKey: 'matchTitle',
    descriptionKey: 'matchDescription'
  }
]

const formatText = (template, values = {}) =>
  template.replace(/\{(\w+)\}/g, (_, key) => values[key] ?? '')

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

  // 30 həftəlik dövr. 31-ci həftədə yenidən 1-ci həftənin sualları açılır.
  const anchor = new Date(2026, 10, 16)
  anchor.setHours(0, 0, 0, 0)

  const weekNumber = Math.floor(
    (monday.getTime() - anchor.getTime()) / (7 * 24 * 60 * 60 * 1000)
  )

  const cycleIndex = ((weekNumber % 30) + 30) % 30

  return { weekKey, cycleIndex }
}

const getWeeklyQuestions = (gameId, cycleIndex, lang) => {
  const t = languages[lang] || languages.en

  const selectedFacts = Array.from({ length: 10 }, (_, index) => {
    const factIndex = (cycleIndex * 7 + index * 3) % facts.length
    return facts[factIndex]
  })

  const questionTypes = ['member', 'song', 'fandom', 'year', 'company']

  return selectedFacts.map((fact, index) => {
    const type = questionTypes[(cycleIndex + index) % questionTypes.length]

    let prompt = ''
    const emoji = fact.emoji

    if (gameId === 'quiz') {
      const templates = {
        member: t.quizMember,
        song: t.quizSong,
        fandom: t.quizFandom,
        year: t.quizYear,
        company: t.quizCompany
      }

      const values = {
        member: fact.member,
        song: fact.song,
        fandom: fact.fandom,
        year: `${fact.group} (${fact.year})`,
        company: fact.group
      }

      prompt = formatText(templates[type], { value: values[type] })
    }

    if (gameId === 'decode') {
      const templates = {
        member: t.decodeMember,
        song: t.decodeSong,
        fandom: t.decodeFandom,
        year: t.decodeEmoji,
        company: t.decodeEmoji
      }

      const values = {
        member: fact.member,
        song: fact.song,
        fandom: fact.fandom,
        year: `${fact.year} • ${fact.member}`,
        company: `${fact.company} • ${fact.song}`
      }

      prompt = formatText(templates[type], {
        value: values[type],
        emoji
      })
    }

    if (gameId === 'match') {
      const templates = {
        member: t.matchMember,
        song: t.matchSong,
        fandom: t.matchFandom,
        year: t.matchYear,
        company: t.matchCompany
      }

      const values = {
        member: fact.member,
        song: fact.song,
        fandom: fact.fandom,
        year: fact.year,
        company: fact.company
      }

      prompt = formatText(templates[type], { value: values[type] })
    }

    const correctIndex = facts.findIndex(item => item.group === fact.group)
    const decoyIndexes = [
      (correctIndex + 3) % facts.length,
      (correctIndex + 7) % facts.length,
      (correctIndex + 13) % facts.length
    ]

    const options = [
      fact.group,
      ...decoyIndexes.map(i => facts[i].group)
    ]

    const shift = (cycleIndex + index) % options.length
    const shuffledOptions = [
      ...options.slice(shift),
      ...options.slice(0, shift)
    ]

    return {
      question: prompt,
      emoji: gameId === 'decode' ? emoji : '',
      options: shuffledOptions,
      answer: fact.group
    }
  })
}

const buildGameData = rows => {
  const data = {
    totalPoints: 0,
    weeklyAttempts: {}
  }

  ;(rows || []).forEach(row => {
    const points = Number(row.score) || 0
    data.totalPoints += points
    data.weeklyAttempts[row.game_id] = points
  })

  return data
}

const styles = `
.games-page {
  min-height: 100vh;
  padding: 55px 7%;
  background: #f7f3fc;
  color: #354c42;
}
.games-container {
  max-width: 1050px;
  margin: 0 auto;
}
.games-header {
  text-align: center;
  margin-bottom: 35px;
}
.games-header h1 {
  font-size: 36px;
  margin-bottom: 10px;
  color: #354c42;
}
.games-header p {
  color: #68776e;
  font-size: 16px;
}
.games-panel {
  background: white;
  border-radius: 18px;
  padding: 28px;
  margin-bottom: 25px;
  box-shadow: 0 5px 20px rgba(70, 50, 90, 0.07);
}
.games-panel h2 { margin-top: 0; }
.games-select {
  width: 100%;
  padding: 14px;
  border: 1px solid #d9cbea;
  border-radius: 10px;
  background: #fff;
  color: #354c42;
  font-size: 16px;
  margin-top: 12px;
}
.games-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
  gap: 20px;
  margin-top: 25px;
}
.game-card {
  background: white;
  border: 1px solid #e8def2;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 4px 15px rgba(70, 50, 90, 0.05);
}
.game-card h3 { margin-top: 0; color: #354c42; }
.game-card p { color: #718078; line-height: 1.5; }
.game-button {
  width: 100%;
  border: none;
  border-radius: 10px;
  padding: 13px 18px;
  margin-top: 12px;
  background: #285943;
  color: white;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
}
.game-button:hover { background: #1d4532; }
.game-button:disabled { opacity: 0.5; cursor: not-allowed; }
.games-score {
  background: #edf5ee;
  border-radius: 12px;
  padding: 18px;
  margin-top: 18px;
}
.games-score strong { color: #285943; }
.game-question {
  font-size: 21px;
  line-height: 1.5;
  margin: 22px 0;
}
.game-option {
  display: block;
  width: 100%;
  padding: 14px;
  margin: 10px 0;
  border: 1px solid #ded3eb;
  border-radius: 10px;
  background: white;
  color: #354c42;
  text-align: left;
  font-size: 15px;
  cursor: pointer;
}
.game-option:hover { background: #f2edf9; }
.game-option.selected {
  border: 2px solid #285943;
  background: #edf5ee;
}
.games-back {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 48px;
  min-height: 48px;
  padding: 10px 15px;
  border: none;
  border-radius: 8px;
  background: #285943;
  color: white;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
  margin-bottom: 20px;
}
.games-back:hover { background: #1d4532; }
.games-back:disabled { opacity: 0.5; cursor: not-allowed; }
.games-message {
  padding: 18px;
  background: white;
  border-radius: 12px;
  color: #6b5b79;
  margin: 20px 0;
}
.games-top-back {
  display: flex;
  justify-content: flex-start;
  margin-bottom: 15px;
}
@media (max-width: 600px) {
  .games-page { padding: 35px 5%; }
  .games-header h1 { font-size: 28px; }
  .games-panel { padding: 20px; }
}
`

function Games() {
  const [user, setUser] = useState(null)
  const [groups, setGroups] = useState([])
  const [selectedGroup, setSelectedGroup] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [scoreError, setScoreError] = useState('')
  const [scoresLoading, setScoresLoading] = useState(false)
  const [savingScore, setSavingScore] = useState(false)
  const [activeGame, setActiveGame] = useState(null)
  const [questionIndex, setQuestionIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState('')
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)
  const [gameData, setGameData] = useState({
    totalPoints: 0,
    weeklyAttempts: {}
  })

  const [language] = useState(() => {
    if (typeof window === 'undefined') return 'en'
    const saved = localStorage.getItem('kpop-world-language')
    return languages[saved] ? saved : 'en'
  })

  const t = languages[language] || languages.en
  const { weekKey, cycleIndex } = getWeekInfo()

  const goToServices = () => {
    if (window.history.length > 1) {
      window.history.back()
    } else {
      window.location.assign('/#services')
    }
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
          }
          return
        }

        const { data: allGroups, error: groupsError } = await supabase
          .from('fan_groups')
          .select('id, name, created_by')

        if (groupsError) throw groupsError

        const { data: memberships, error: membersError } = await supabase
          .from('fan_group_members')
          .select('group_id')
          .eq('user_id', currentUser.id)

        if (membersError) throw membersError

        const memberGroupIds = (memberships || []).map(item => item.group_id)

        const accessibleGroups = (allGroups || []).filter(group =>
          memberGroupIds.includes(group.id) ||
          group.created_by === currentUser.id
        )

        if (mounted) {
          setUser(currentUser)
          setGroups(accessibleGroups)
        }
      } catch (err) {
        console.error('Games access error:', err)
        if (mounted) setError(t.loadError)
      } finally {
        if (mounted) setLoading(false)
      }
    }

    loadAccess()

    return () => {
      mounted = false
    }
  }, [])

  useEffect(() => {
    let mounted = true

    const loadScores = async () => {
      if (!user || !selectedGroup) {
        setGameData({
          totalPoints: 0,
          weeklyAttempts: {}
        })
        return
      }

      setScoresLoading(true)
      setScoreError('')

      try {
        const { data, error: scoresError } = await supabase
          .from('game_scores')
          .select('game_id, week_key, score')
          .eq('user_id', user.id)
          .eq('group_id', selectedGroup)
          .eq('week_key', weekKey)

        if (scoresError) throw scoresError

        if (mounted) setGameData(buildGameData(data))
      } catch (err) {
        console.error('Loading game scores error:', err)
        if (mounted) setScoreError(t.scoreLoadError)
      } finally {
        if (mounted) setScoresLoading(false)
      }
    }

    loadScores()

    return () => {
      mounted = false
    }
  }, [user, selectedGroup, weekKey])

  const currentWeekAttempts = gameData.weeklyAttempts || {}

  const saveGameScore = async (gameId, newScore) => {
    if (!user || !selectedGroup) return false

    setSavingScore(true)
    setScoreError('')

    try {
      const { error: insertError } = await supabase
        .from('game_scores')
        .insert({
          user_id: user.id,
          group_id: selectedGroup,
          game_id: gameId,
          week_key: weekKey,
          score: newScore
        })

      if (insertError) throw insertError

      const { data, error: reloadError } = await supabase
        .from('game_scores')
        .select('game_id, week_key, score')
        .eq('user_id', user.id)
        .eq('group_id', selectedGroup)
        .eq('week_key', weekKey)

      if (reloadError) throw reloadError

      setGameData(buildGameData(data))
      return true
    } catch (err) {
      console.error('Saving game score error:', err)

      if (err.code === '23505') {
        setScoreError(t.alreadyPlayed)
      } else {
        setScoreError(t.scoreSaveError)
      }

      return false
    } finally {
      setSavingScore(false)
    }
  }

  const startGame = game => {
    if (
      currentWeekAttempts[game.id] !== undefined ||
      scoresLoading
    ) return

    const weeklyGame = {
      ...game,
      questions: getWeeklyQuestions(game.id, cycleIndex, language)
    }

    setScoreError('')
    setActiveGame(weeklyGame)
    setQuestionIndex(0)
    setSelectedAnswer('')
    setScore(0)
    setFinished(false)
  }

  const submitAnswer = async () => {
    if (!selectedAnswer || !activeGame || savingScore) return

    const currentQuestion = activeGame.questions[questionIndex]
    const updatedScore = score +
      (selectedAnswer === currentQuestion.answer ? 10 : 0)

    if (questionIndex === activeGame.questions.length - 1) {
      const saved = await saveGameScore(activeGame.id, updatedScore)

      if (saved) {
        setScore(updatedScore)
        setFinished(true)
      }

      return
    }

    setScore(updatedScore)
    setQuestionIndex(questionIndex + 1)
    setSelectedAnswer('')
  }

  const weeklyScore = gameData.totalPoints

  if (loading) {
    return (
      <div className="games-page">
        <style>{styles}</style>
        <div className="games-container">
          <div className="games-message">{t.loading}</div>
        </div>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="games-page">
        <style>{styles}</style>
        <div className="games-container">
          <h1>{t.title}</h1>
          <div className="games-message">{t.login}</div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="games-page">
        <style>{styles}</style>
        <div className="games-container">
          <h1>{t.title}</h1>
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
          <div className="games-header">
            <h1>{t.title}</h1>
            <p>{t.subtitle}</p>
          </div>
          <div className="games-message">
            {t.noGroups}
            <br />
            {t.noGroupAccess}
          </div>
        </div>
      </div>
    )
  }

  const currentQuestion = activeGame?.questions[questionIndex]

  return (
    <div className="games-page">
      <style>{styles}</style>

      <div className="games-container">
        {!activeGame && (
          <div className="games-top-back">
            <button
              className="games-back"
              onClick={goToServices}
              aria-label={t.backHome}
              title={t.backHome}
            >
              {t.backHome}
            </button>
          </div>
        )}

        <div className="games-header">
          <h1>{t.title}</h1>
          <p>{t.subtitle}</p>
        </div>

        {!activeGame ? (
          <>
            <div className="games-panel">
              <h2>{t.selectGroup}</h2>
              <p>{t.groupInfo}</p>

              <select
                className="games-select"
                value={selectedGroup}
                onChange={event => setSelectedGroup(event.target.value)}
              >
                <option value="">{t.chooseGroup}</option>
                {groups.map(group => (
                  <option key={group.id} value={group.id}>
                    {group.name}
                  </option>
                ))}
              </select>

              {selectedGroup && (
                <div className="games-score">
                  {scoresLoading ? (
                    <p>{t.loadingPoints}</p>
                  ) : (
                    <>
                      <p>
                        <strong>
                          {t.weeklyPoints}: {weeklyScore}/300
                        </strong>
                      </p>
                      <p>{t.eachGame}</p>
                    </>
                  )}
                </div>
              )}

              {scoreError && (
                <div className="games-message">{scoreError}</div>
              )}
            </div>

            {selectedGroup && (
              <>
                <h2>{t.chooseGame}</h2>

                <div className="games-grid">
                  {gameDefinitions.map(game => {
                    const alreadyPlayed =
                      currentWeekAttempts[game.id] !== undefined

                    return (
                      <div className="game-card" key={game.id}>
                        <h3>{t[game.titleKey]}</h3>
                        <p>{t[game.descriptionKey]}</p>
                        <p>
                          <strong>
                            {t.gameMaximum} {t.points}
                          </strong>
                        </p>

                        {alreadyPlayed ? (
                          <div className="games-score">
                            <strong>{t.completed}</strong>
                            <p>
                              {t.yourScore}: {currentWeekAttempts[game.id]}/100
                            </p>
                          </div>
                        ) : (
                          <button
                            className="game-button"
                            disabled={scoresLoading || Boolean(scoreError)}
                            onClick={() => startGame(game)}
                          >
                            {t.play}
                          </button>
                        )}
                      </div>
                    )
                  })}
                </div>
              </>
            )}
          </>
        ) : (
          <div className="games-panel">
            <button
              className="games-back"
              disabled={savingScore}
              onClick={() => setActiveGame(null)}
            >
              {t.backGames}
            </button>

            <h2>{t[activeGame.titleKey]}</h2>

            {!finished ? (
              <>
                <p>
                  {formatText(t.questionCount, {
                    current: questionIndex + 1,
                    total: activeGame.questions.length
                  })}
                </p>

                <div className="games-score">
                  {t.currentScore}: <strong>{score} {t.points}</strong>
                </div>

                <h3 className="game-question">
                  {currentQuestion.question}
                </h3>

                {currentQuestion.emoji && (
                  <div className="game-question" aria-label="Emoji clue">
                    {currentQuestion.emoji}
                  </div>
                )}

                {currentQuestion.options.map(option => (
                  <button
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
                  className="game-button"
                  disabled={!selectedAnswer || savingScore}
                  onClick={submitAnswer}
                >
                  {savingScore
                    ? t.saving
                    : questionIndex === activeGame.questions.length - 1
                      ? t.finish
                      : t.next}
                </button>
              </>
            ) : (
              <div className="games-score">
                <h2>{t.gameCompleted}</h2>
                <p>
                  {t.yourScore}: <strong>{score}/100 {t.points}</strong>
                </p>
                <p>{t.completedInfo}</p>
                <button
                  className="game-button"
                  onClick={() => setActiveGame(null)}
                >
                  {t.backGames}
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
