// REAL FLIGHT ACADEMY — 3D Flight Simulator Engine with Left-Click Drag Stick, Route Map & Detailed 3D Aircraft

const ROUTES = {
  tas_skd: {
    id: "tas_skd",
    label: "UTTT → UTSS",
    originName: "Toshkent (UTTT)",
    destName: "Samarqand (UTSS)",
    start: { x: 0, z: 120 },
    dest: { x: -240, z: -880 }
  },
  tas_bhk: {
    id: "tas_bhk",
    label: "UTTT → UTSB",
    originName: "Toshkent (UTTT)",
    destName: "Buxoro (UTSB)",
    start: { x: 0, z: 120 },
    dest: { x: -520, z: -1050 }
  },
  tas_fga: {
    id: "tas_fga",
    label: "UTTT → UTFF",
    originName: "Toshkent (UTTT)",
    destName: "Farg‘ona (UTFF)",
    start: { x: 0, z: 120 },
    dest: { x: 480, z: -960 }
  },
  skd_ugc: {
    id: "skd_ugc",
    label: "UTSS → UTNU",
    originName: "Samarqand (UTSS)",
    destName: "Urganch (UTNU)",
    start: { x: 0, z: 120 },
    dest: { x: -640, z: -1120 }
  }
};

const AIRCRAFT_CONFIGS = {
  b737: {
    id: "b737",
    name: "Boeing 737",
    category: "Narrow-Body Jet",
    fuselageLength: 13.8,
    fuselageRadius: 1.06,
    wingspan: 14.6,
    wingChord: 2.35,
    isWidebody: false,
    isHighWing: false,
    engines: 2,
    engineScale: 0.96,
    maxSpeedKt: 460,
    stallSpeedKt: 118,
    climbRateFactor: 1.05,
    agility: 0.96,
    inertia: 1.05,
    fuelBurnPerSec: 0.06,
    color: "#f8fafc",
    stripeColor: "#0284c7"
  },
  b747: {
    id: "b747",
    name: "Boeing 747",
    category: "Jumbo Jet",
    fuselageLength: 18.2,
    fuselageRadius: 1.46,
    wingspan: 19.8,
    wingChord: 3.1,
    isWidebody: true,
    isHighWing: false,
    engines: 4,
    engineScale: 1.0,
    maxSpeedKt: 495,
    stallSpeedKt: 126,
    climbRateFactor: 0.92,
    agility: 0.78,
    inertia: 1.32,
    fuelBurnPerSec: 0.11,
    color: "#f1f5f9",
    stripeColor: "#dc2626"
  },
  a320: {
    id: "a320",
    name: "Airbus A320",
    category: "Fly-By-Wire Jet",
    fuselageLength: 13.5,
    fuselageRadius: 1.03,
    wingspan: 14.4,
    wingChord: 2.28,
    isWidebody: false,
    isHighWing: false,
    engines: 2,
    engineScale: 0.94,
    maxSpeedKt: 455,
    stallSpeedKt: 114,
    climbRateFactor: 1.08,
    agility: 1.04,
    inertia: 0.96,
    fuelBurnPerSec: 0.055,
    color: "#ffffff",
    stripeColor: "#0ea5e9"
  },
  a380: {
    id: "a380",
    name: "Airbus A380",
    category: "Double-Deck Superjumbo",
    fuselageLength: 19.4,
    fuselageRadius: 1.65,
    wingspan: 21.6,
    wingChord: 3.4,
    isWidebody: true,
    isHighWing: false,
    engines: 4,
    engineScale: 1.12,
    maxSpeedKt: 500,
    stallSpeedKt: 122,
    climbRateFactor: 0.9,
    agility: 0.74,
    inertia: 1.42,
    fuelBurnPerSec: 0.13,
    color: "#f8fafc",
    stripeColor: "#1d4ed8"
  },
  c172: {
    id: "c172",
    name: "Cessna 172",
    category: "Single-Engine Trainer",
    fuselageLength: 7.6,
    fuselageRadius: 0.6,
    wingspan: 9.6,
    wingChord: 1.48,
    isWidebody: false,
    isHighWing: true,
    engines: 1,
    engineScale: 0.58,
    maxSpeedKt: 165,
    stallSpeedKt: 52,
    climbRateFactor: 0.88,
    agility: 1.32,
    inertia: 0.55,
    fuelBurnPerSec: 0.025,
    color: "#f8fafc",
    stripeColor: "#16a34a"
  }
};

const I18N = {
  uz: {
    subtitle: "3D Aerodinamik Uchish Simulyatori",
    aircraftHeading: "Samolyot tanlash",
    lessonsHeading: "10 ta Uchish Darsi",
    mouseOn: "🖱 Sichqoncha: ON",
    mouseOff: "🖱 Sichqoncha: OFF",
    extCam: "📷 Tashqi kamera",
    intCam: "🛫 Kabina kamera",
    pause: "⏸ To‘xtatish",
    resume: "▶ Davom ettirish",
    pauseTitle: "Simulyatsiya to‘xtatildi",
    pauseDesc: "Davom ettirish uchun tugmani bosing.",
    voiceOn: "🔊 Ovoz: ON",
    voiceOff: "🔇 Ovoz: OFF",
    helpBtn: "? Yordam (H)",
    taskLabel: "Virtual mashq vazifasi:",
    pending: "Jarayonda",
    completed: "Bajarildi",
    completeBtn: "✓ Mashqni yakunlash",
    resetBtn: "↺ Start aeroportiga",
    logHeading: "Parvoz jurnali & Natijalar",
    clearBtn: "Tozalash",
    disclaimer:
      "Muhim: Bu o‘quv simulyatori bo‘lib, haqiqiy samolyotni boshqarish yoki uchuvchi litsenziyasini olish o‘rnini bosmaydi. Haqiqiy parvoz uchun sertifikatlangan instruktor va tasdiqlangan o‘quv dasturi kerak.",
    stallAlert: "OGOHLANTIRISH: STALL XAVFI! Tezlikni oshiring (R/Scroll) va burunni pastga tushiring (W).",
    lowFuelAlert: "OGOHLANTIRISH: YONILG‘I KAM QOLDI!",
    arrivedMsg: "MANZIL AEROPORTIGA YETIB KELDINGIZ VA TO‘XTADINGIZ! Parvoz muvaffaqiyatli yakunlandi.",
    helpTitle: "Boshqaruv va Yordam (H)",
    helpHtml: `
      <p><strong>Sichqoncha bilan uchish (Chap tugmani bosib tortish):</strong></p>
      <ul>
        <li><strong>Chap tugmani bosib PASTGA tortsangiz</strong> — samolyot <strong>TEPAGА</strong> ko‘tariladi.</li>
        <li><strong>Chap tugmani bosib YUQORIGA sursangiz</strong> — samolyot <strong>PASTGA</strong> tushadi.</li>
        <li><strong>Chap tugmani bosib CHAPGA / O‘NGGA tortsangiz</strong> — samolyot chapga / o‘ngga og‘adi va buriladi.</li>
        <li><strong>Sichqoncha g‘ildiragi (Scroll)</strong> — dvigatel quvvatini oshiradi/kamaytiradi.</li>
      </ul>
      <p><strong>Klaviatura:</strong> W/S — burun past/yuqori, A/D — og‘ish, Q/E — yo‘nalish, R/F — quvvat, C — flap, G — shassi, H — yordam.</p>
    `
  },
  ru: {
    subtitle: "3D Аэродинамический Симулятор Полёта",
    aircraftHeading: "Выбор самолёта",
    lessonsHeading: "10 Уроков Полётной Подготовки",
    mouseOn: "🖱 Мышь: ВКЛ",
    mouseOff: "🖱 Мышь: ВЫКЛ",
    extCam: "📷 Внешняя камера",
    intCam: "🛫 Кабина пилота",
    pause: "⏸ Пауза",
    resume: "▶ Продолжить",
    pauseTitle: "Симуляция на паузе",
    pauseDesc: "Нажмите кнопку, чтобы продолжить полёт.",
    voiceOn: "🔊 Голос: ВКЛ",
    voiceOff: "🔇 Голос: ВЫКЛ",
    helpBtn: "? Помощь (H)",
    taskLabel: "Практическое задание:",
    pending: "В процессе",
    completed: "Выполнено",
    completeBtn: "✓ Завершить урок",
    resetBtn: "↺ В аэропорт вылета",
    logHeading: "Журнал полёта и результаты",
    clearBtn: "Очистить",
    disclaimer:
      "Важно: Это учебный симулятор, он не заменяет управление реальным самолётом или получение лицензии пилота. Для реальных полётов требуются сертифицированный инструктор и утверждённая программа.",
    stallAlert: "ВНИМАНИЕ: СВАЛИВАНИЕ! Добавьте тягу и опустите нос.",
    lowFuelAlert: "ВНИМАНИЕ: НИЗКИЙ УРОВЕНЬ ТОПЛИВА!",
    arrivedMsg: "ВЫ ПРИБЫЛИ В АЭРОПОРТ НАЗНАЧЕНИЯ И ОСТАНОВИЛИСЬ! Полёт успешно завершён.",
    helpTitle: "Управление и Справка (H)",
    helpHtml: `
      <p><strong>Управление мышью (зажав левую кнопку):</strong></p>
      <ul>
        <li>Зажмите ЛКМ и тяните <strong>ВНИЗ</strong> — самолёт летит <strong>ВВЕРХ</strong>.</li>
        <li>Зажмите ЛКМ и ведите <strong>ВВЕРХ</strong> — самолёт снижается.</li>
        <li>Зажмите ЛКМ и ведите влево/вправо — крен и разворот.</li>
        <li><strong>Колёсико мыши</strong> — регулировка тяги.</li>
      </ul>
    `
  },
  en: {
    subtitle: "3D Aerodynamic Flight Training Simulator",
    aircraftHeading: "Select Aircraft",
    lessonsHeading: "10 Flight Training Lessons",
    mouseOn: "🖱 Mouse Fly: ON",
    mouseOff: "🖱 Mouse Fly: OFF",
    extCam: "📷 Exterior Camera",
    intCam: "🛫 Cockpit View",
    pause: "⏸ Pause",
    resume: "▶ Resume",
    pauseTitle: "Simulation Paused",
    pauseDesc: "Press resume to continue flying.",
    voiceOn: "🔊 Voice: ON",
    voiceOff: "🔇 Voice: OFF",
    helpBtn: "? Help (H)",
    taskLabel: "Flight exercise task:",
    pending: "In Progress",
    completed: "Completed",
    completeBtn: "✓ Complete Lesson",
    resetBtn: "↺ Reset to Origin",
    logHeading: "Flight Log & Scores",
    clearBtn: "Clear",
    disclaimer:
      "Important: This is a training simulator and does not replace real aircraft operation or earning a pilot license. Real flight requires a certified instructor and an approved training syllabus.",
    stallAlert: "WARNING: STALL RISK! Increase power and lower nose.",
    lowFuelAlert: "WARNING: LOW FUEL!",
    arrivedMsg: "ARRIVED AT DESTINATION AIRPORT AND STOPPED! Flight completed.",
    helpTitle: "Controls & Help (H)",
    helpHtml: `
      <p><strong>Mouse Flight (Hold Left Click &amp; Drag):</strong></p>
      <ul>
        <li>Hold Left Click and pull <strong>DOWN</strong> — aircraft climbs <strong>UP</strong>.</li>
        <li>Hold Left Click and push <strong>UP</strong> — aircraft pitches down.</li>
        <li>Hold Left Click and drag left/right — bank and turn.</li>
        <li><strong>Mouse Wheel</strong> — adjusts engine throttle.</li>
      </ul>
    `
  }
};

const LESSONS = [
  {
    id: 1,
    pts: 100,
    uz: {
      title: "1. Samolyot kabinasi va xarita bilan tanishish",
      explain: "Xaritada START (boshlang‘ich) va TARGET (manzil) aeroporti ko‘rinadi. Quvvatni oshirib boshlang.",
      task: "Quvvatni 25% dan oshiring.",
      voice: "1-dars. Xaritada manzil aeroportini ko‘ring va quvvatni oshiring."
    },
    ru: {
      title: "1. Знакомство с кабиной и картой",
      explain: "На карте показаны аэропорт вылета и пункт назначения. Увеличьте тягу.",
      task: "Поднимите тягу выше 25%.",
      voice: "Урок 1. Ознакомьтесь с картой маршрута и увеличьте тягу."
    },
    en: {
      title: "1. Cockpit & Route Map Overview",
      explain: "Check your origin and destination on the live radar map and increase thrust.",
      task: "Increase throttle above 25%.",
      voice: "Lesson 1. Check the route map and increase throttle."
    }
  },
  {
    id: 2,
    pts: 100,
    uz: {
      title: "2. Uchishdan oldingi tekshiruv",
      explain: "Flap va shassi holatini tekshiring.",
      task: "Flaplarni chiqaring (C tugmasi).",
      voice: "2-dars. C tugmasi bilan flaplarni chiqaring."
    },
    ru: {
      title: "2. Предполётная проверка",
      explain: "Проверьте закрылки и шасси перед взлётом.",
      task: "Выпустите закрылки клавишей C.",
      voice: "Урок 2. Выпустите закрылки клавишей C."
    },
    en: {
      title: "2. Pre-Flight Check",
      explain: "Configure flaps and verify landing gear before takeoff.",
      task: "Deploy flaps using key C.",
      voice: "Lesson 2. Deploy flaps using key C."
    }
  },
  {
    id: 3,
    pts: 100,
    uz: {
      title: "3. Sichqoncha bilan boshqarish",
      explain: "Sichqonchaning chap tugmasini bosib pastga tortsangiz tepaga uchadi, yuqoriga tortsangiz pastga tushadi.",
      task: "Chap tugmani bosib tortib yoki W/S/A/D bilan burunni/og‘ishni o‘zgartiring.",
      voice: "3-dars. Sichqonchaning chap tugmasini bosib pastga tortsangiz tepaga ko‘tariladi."
    },
    ru: {
      title: "3. Управление мышью",
      explain: "Зажмите левую кнопку мыши и потяните вниз для набора высоты или вверх для снижения.",
      task: "Измените тангаж или крен мышью или клавишами.",
      voice: "Урок 3. Зажмите левую кнопку мыши и потяните вниз для подъёма."
    },
    en: {
      title: "3. Mouse Stick Control",
      explain: "Hold left click and pull DOWN to climb UP, push UP to dive, or drag left/right to roll.",
      task: "Adjust pitch or roll using left-click drag or keys.",
      voice: "Lesson 3. Hold left click and pull down to climb up."
    }
  },
  {
    id: 4,
    pts: 100,
    uz: {
      title: "4. Uchish-qo‘nish yo‘lagida tezlanish",
      explain: "Yo‘lak bo‘ylab tezlikni oshiring.",
      task: "Tezlikni 50 knot dan oshiring.",
      voice: "4-dars. Yo‘lakda tezlikni 50 knot dan oshiring."
    },
    ru: {
      title: "4. Разгон по полосе",
      explain: "Наберите скорость разгона на взлётной полосе.",
      task: "Достигните скорости более 50 узлов.",
      voice: "Урок 4. Разгоните самолёт выше 50 узлов."
    },
    en: {
      title: "4. Runway Acceleration",
      explain: "Accelerate smoothly along the departure runway.",
      task: "Reach at least 50 knots airspeed.",
      voice: "Lesson 4. Accelerate to at least 50 knots."
    }
  },
  {
    id: 5,
    pts: 100,
    uz: {
      title: "5. Havoga ko‘tarilish",
      explain: "Chap tugmani bosib pastga torting (yoki S bosing) va 140 ft balandlikka chiqing.",
      task: "140 ft balandlikka ko‘tariling.",
      voice: "5-dars. Havoga ko‘tarilib 140 futga chiqing."
    },
    ru: {
      title: "5. Взлёт",
      explain: "Потяните мышь вниз с зажатой ЛКМ и наберите высоту 140 футов.",
      task: "Наберите высоту 140 футов.",
      voice: "Урок 5. Выполните взлёт до 140 футов."
    },
    en: {
      title: "5. Takeoff Climb",
      explain: "Pull down with left mouse button held (or press S) and climb to 140 ft.",
      task: "Climb to at least 140 ft.",
      voice: "Lesson 5. Take off and climb to 140 feet."
    }
  },
  {
    id: 6,
    pts: 100,
    uz: {
      title: "6. Manzil tomonga burilish",
      explain: "Xaritadagi DEST (manzil) aeroporti tomonga buriling.",
      task: "Yo‘nalishni 30° ga o‘zgartiring.",
      voice: "6-dars. Manzil aeroporti tomonga buriling."
    },
    ru: {
      title: "6. Разворот на курс",
      explain: "Поверните в сторону аэропорта назначения на карте.",
      task: "Измените курс минимум на 30 градусов.",
      voice: "Урок 6. Возьмите курс к аэропорту назначения."
    },
    en: {
      title: "6. Turn Toward Destination",
      explain: "Bank and turn toward the target airport shown on the radar map.",
      task: "Change heading by at least 30 degrees.",
      voice: "Lesson 6. Turn toward the destination airport on the map."
    }
  },
  {
    id: 7,
    pts: 100,
    uz: {
      title: "7. Marsrut bo‘ylab parvoz",
      explain: "Manzil aeroportiga qarab parvoz qiling.",
      task: "Manzilgacha bo‘lgan masofani kamaytiring.",
      voice: "7-dars. Manzil aeroportiga yaqinlashing."
    },
    ru: {
      title: "7. Полёт по маршруту",
      explain: "Летите в направлении аэропорта назначения.",
      task: "Сократите дистанцию до точки назначения.",
      voice: "Урок 7. Летите в сторону аэропорта назначения."
    },
    en: {
      title: "7. Enroute Navigation",
      explain: "Fly toward your destination airport and reduce remaining distance.",
      task: "Reduce distance to destination.",
      voice: "Lesson 7. Fly toward your destination airport."
    }
  },
  {
    id: 8,
    pts: 100,
    uz: {
      title: "8. Kruiz balandligiga chiqish",
      explain: "Barqaror balandlikka chiqing (250 ft+).",
      task: "250 ft balandlikka ko‘tariling.",
      voice: "8-dars. 250 fut balandlikka chiqing."
    },
    ru: {
      title: "8. Набор крейсерской высоты",
      explain: "Наберите высоту не менее 250 футов.",
      task: "Достигните высоты 250 футов.",
      voice: "Урок 8. Поднимитесь на 250 футов."
    },
    en: {
      title: "8. Cruise Altitude",
      explain: "Climb to at least 250 ft for smooth enroute flight.",
      task: "Reach at least 250 ft altitude.",
      voice: "Lesson 8. Climb to at least 250 feet."
    }
  },
  {
    id: 9,
    pts: 100,
    uz: {
      title: "9. Qo‘nishga yaqinlashish",
      explain: "Manzil aeroportiga yaqinlashib, shassini chiqaring (G) va tezlikni kamaytiring.",
      task: "Shassini chiqaring va manzilga 450 birlikdan yaqinlashing.",
      voice: "9-dars. Qo‘nishga tayyorlaning va manzilga yaqinlashing."
    },
    ru: {
      title: "9. Подход к аэродрому назначения",
      explain: "Выпустите шасси (G) и приближайтесь к полосе назначения.",
      task: "Выпустите шасси и приблизитесь к цели.",
      voice: "Урок 9. Выпустите шасси и приближайтесь к цели."
    },
    en: {
      title: "9. Approach to Destination",
      explain: "Lower landing gear (G) and approach the destination runway.",
      task: "Lower gear and get closer to destination.",
      voice: "Lesson 9. Lower gear and approach the destination."
    }
  },
  {
    id: 10,
    pts: 100,
    uz: {
      title: "10. Manzil aeroportiga qo‘nish va to‘xtash",
      explain: "Manzil aeroporti yo‘lagiga qo‘ning va to‘liq to‘xtang.",
      task: "Manzil aeroportiga yetib boring yoki qo‘nishni yakunlang.",
      voice: "10-dars. Manzil aeroportiga qo‘nib to‘xtang."
    },
    ru: {
      title: "10. Посадка и остановка",
      explain: "Приземлитесь на полосу назначения и остановитесь.",
      task: "Прибудьте в аэропорт назначения и остановитесь.",
      voice: "Урок 10. Выполните посадку и остановку."
    },
    en: {
      title: "10. Land & Stop at Destination",
      explain: "Touch down at the destination airport and bring the aircraft to a stop.",
      task: "Arrive and stop at the destination airport.",
      voice: "Lesson 10. Land and stop at the destination airport."
    }
  }
];

const state = {
  lang: "uz",
  routeId: "tas_skd",
  aircraftId: "b737",
  lessonIndex: 0,
  paused: false,
  voiceEnabled: true,
  mouseFlightEnabled: true,
  cameraMode: "exterior",
  timeOfDay: "day",
  weather: "clear",
  completedLessons: new Set(),
  logs: [],
  initialHeading: 0,
  initialDist: 1000,
  arrived: false,
  keys: {},
  leftMouseDown: false,
  dragStart: { x: 0, y: 0 },
  dragNorm: { x: 0, y: 0 },
  camYaw: 0,
  camPitch: 0.2,
  sim: {
    x: 0,
    y: 2.0,
    z: 120,
    speedKt: 0,
    headingDeg: 0,
    pitchDeg: 0,
    rollDeg: 0,
    verticalSpeedFpm: 0,
    throttle: 0,
    fuel: 100,
    gearDown: true,
    flapsDeg: 0
  }
};

// Three.js Setup
const canvas = document.getElementById("simCanvas");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x38bdf8);

const camera = new THREE.PerspectiveCamera(60, 16 / 9, 0.2, 3500);

const sunLight = new THREE.DirectionalLight(0xffffff, 1.35);
sunLight.position.set(160, 260, 140);
scene.add(sunLight);

const hemiLight = new THREE.HemisphereLight(0xbae6fd, 0x1e293b, 0.9);
scene.add(hemiLight);

// Ground
const ground = new THREE.Mesh(
  new THREE.PlaneGeometry(5000, 5000),
  new THREE.MeshLambertMaterial({ color: 0x1e4d30 })
);
ground.rotation.x = -Math.PI / 2;
scene.add(ground);

// Origin & Destination Runway Groups
function createRunwayGroup(colorAccent) {
  const grp = new THREE.Group();
  const tarmac = new THREE.Mesh(
    new THREE.PlaneGeometry(24, 460),
    new THREE.MeshLambertMaterial({ color: 0x1e293b })
  );
  tarmac.rotation.x = -Math.PI / 2;
  tarmac.position.y = 0.05;
  grp.add(tarmac);

  for (let i = -200; i <= 200; i += 28) {
    const stripe = new THREE.Mesh(
      new THREE.PlaneGeometry(0.9, 12),
      new THREE.MeshBasicMaterial({ color: 0xf8fafc })
    );
    stripe.rotation.x = -Math.PI / 2;
    stripe.position.set(0, 0.08, i);
    grp.add(stripe);
  }

  const ring = new THREE.Mesh(
    new THREE.RingGeometry(18, 23, 32),
    new THREE.MeshBasicMaterial({ color: colorAccent, side: THREE.DoubleSide })
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.1;
  grp.add(ring);

  const tower = new THREE.Mesh(
    new THREE.CylinderGeometry(3.5, 4.8, 28, 12),
    new THREE.MeshLambertMaterial({ color: 0x94a3b8 })
  );
  tower.position.set(36, 14, 40);
  grp.add(tower);

  const cab = new THREE.Mesh(
    new THREE.CylinderGeometry(6.2, 5.2, 5.5, 12),
    new THREE.MeshLambertMaterial({ color: colorAccent })
  );
  cab.position.set(36, 29.5, 40);
  grp.add(cab);

  return grp;
}

const originAirport = createRunwayGroup(0x38bdf8);
scene.add(originAirport);

const destAirport = createRunwayGroup(0x22c55e);
scene.add(destAirport);

const beaconPole = new THREE.Mesh(
  new THREE.CylinderGeometry(1.2, 1.2, 220, 12),
  new THREE.MeshBasicMaterial({ color: 0x22c55e, transparent: true, opacity: 0.25 })
);
scene.add(beaconPole);

// Clouds
const cloudsGroup = new THREE.Group();
const cloudMat = new THREE.MeshLambertMaterial({ color: 0xffffff, transparent: true, opacity: 0.85 });
for (let i = 0; i < 36; i++) {
  const puff = new THREE.Mesh(new THREE.DodecahedronGeometry(14 + (i % 5) * 4, 1), cloudMat);
  puff.position.set(
    ((i * 113) % 1600) - 800,
    110 + (i % 4) * 32,
    ((i * 149) % 1800) - 1300
  );
  cloudsGroup.add(puff);
}
scene.add(cloudsGroup);

// Rain
const rainCount = 1400;
const rainPositions = new Float32Array(rainCount * 3);
for (let i = 0; i < rainCount; i++) {
  rainPositions[i * 3] = (Math.random() - 0.5) * 280;
  rainPositions[i * 3 + 1] = Math.random() * 120;
  rainPositions[i * 3 + 2] = (Math.random() - 0.5) * 280;
}
const rainGeo = new THREE.BufferGeometry();
rainGeo.setAttribute("position", new THREE.BufferAttribute(rainPositions, 3));
const rainPoints = new THREE.Points(
  rainGeo,
  new THREE.PointsMaterial({ color: 0x93c5fd, size: 0.5, transparent: true, opacity: 0.75 })
);
rainPoints.visible = false;
scene.add(rainPoints);

// Detailed 3D Aircraft Group
const aircraftGroup = new THREE.Group();
scene.add(aircraftGroup);
let gearMeshes = [];
let turbineMeshes = [];

function rebuildAircraftModel(cfg) {
  while (aircraftGroup.children.length > 0) {
    aircraftGroup.remove(aircraftGroup.children[0]);
  }
  gearMeshes = [];
  turbineMeshes = [];

  const bodyMat = new THREE.MeshPhongMaterial({ color: cfg.color, shininess: 65 });
  const stripeMat = new THREE.MeshPhongMaterial({ color: cfg.stripeColor, shininess: 50 });
  const darkMat = new THREE.MeshPhongMaterial({ color: 0x1e293b, shininess: 30 });
  const metalMat = new THREE.MeshPhongMaterial({ color: 0x94a3b8, shininess: 90 });

  const fuselage = new THREE.Mesh(
    new THREE.CylinderGeometry(cfg.fuselageRadius, cfg.fuselageRadius, cfg.fuselageLength, 24),
    bodyMat
  );
  fuselage.rotation.x = Math.PI / 2;
  aircraftGroup.add(fuselage);

  const stripe = new THREE.Mesh(
    new THREE.CylinderGeometry(cfg.fuselageRadius * 1.008, cfg.fuselageRadius * 1.008, cfg.fuselageLength * 0.75, 24),
    stripeMat
  );
  stripe.rotation.x = Math.PI / 2;
  stripe.position.y = -cfg.fuselageRadius * 0.25;
  aircraftGroup.add(stripe);

  const nose = new THREE.Mesh(
    new THREE.ConeGeometry(cfg.fuselageRadius * 0.99, cfg.fuselageRadius * 2.6, 24),
    bodyMat
  );
  nose.rotation.x = -Math.PI / 2;
  nose.position.z = -cfg.fuselageLength / 2 - cfg.fuselageRadius * 1.25;
  aircraftGroup.add(nose);

  const tailCone = new THREE.Mesh(
    new THREE.ConeGeometry(cfg.fuselageRadius * 0.96, cfg.fuselageLength * 0.28, 24),
    bodyMat
  );
  tailCone.rotation.x = Math.PI / 2;
  tailCone.position.z = cfg.fuselageLength / 2 + cfg.fuselageLength * 0.13;
  aircraftGroup.add(tailCone);

  const windshield = new THREE.Mesh(
    new THREE.BoxGeometry(cfg.fuselageRadius * 1.15, cfg.fuselageRadius * 0.42, cfg.fuselageRadius * 1.25),
    new THREE.MeshPhongMaterial({ color: 0x091629, shininess: 120 })
  );
  windshield.position.set(0, cfg.fuselageRadius * 0.62, -cfg.fuselageLength * 0.38);
  windshield.rotation.x = 0.22;
  aircraftGroup.add(windshield);

  const wingY = cfg.isHighWing ? cfg.fuselageRadius * 0.84 : -cfg.fuselageRadius * 0.14;
  const wings = new THREE.Mesh(
    new THREE.BoxGeometry(cfg.wingspan, 0.22, cfg.wingChord),
    bodyMat
  );
  wings.position.set(0, wingY, -0.35);
  aircraftGroup.add(wings);

  [-1, 1].forEach((side) => {
    const winglet = new THREE.Mesh(
      new THREE.BoxGeometry(0.16, cfg.fuselageRadius * 1.1, cfg.wingChord * 0.35),
      stripeMat
    );
    winglet.position.set(side * (cfg.wingspan / 2), wingY + cfg.fuselageRadius * 0.5, -0.35);
    winglet.rotation.z = -side * 0.18;
    aircraftGroup.add(winglet);
  });

  const vTail = new THREE.Mesh(
    new THREE.BoxGeometry(0.24, cfg.fuselageRadius * 2.8, cfg.wingChord * 0.78),
    stripeMat
  );
  vTail.position.set(0, cfg.fuselageRadius * 1.3, cfg.fuselageLength * 0.43);
  vTail.rotation.x = -0.25;
  aircraftGroup.add(vTail);

  const hTail = new THREE.Mesh(
    new THREE.BoxGeometry(cfg.wingspan * 0.4, 0.16, cfg.wingChord * 0.48),
    bodyMat
  );
  hTail.position.set(0, cfg.fuselageRadius * 0.45, cfg.fuselageLength * 0.46);
  aircraftGroup.add(hTail);

  const engRadius = cfg.fuselageRadius * 0.36 * cfg.engineScale;
  const engLen = cfg.wingChord * 0.9 * cfg.engineScale;
  const engY = wingY - engRadius * 0.85;

  const addEngine = (xPos, zPos) => {
    const nacelle = new THREE.Mesh(
      new THREE.CylinderGeometry(engRadius, engRadius * 0.92, engLen, 18),
      darkMat
    );
    nacelle.rotation.x = Math.PI / 2;
    nacelle.position.set(xPos, engY, zPos);
    aircraftGroup.add(nacelle);

    const fan = new THREE.Mesh(
      new THREE.BoxGeometry(engRadius * 1.7, 0.14, 0.14),
      metalMat
    );
    fan.position.set(xPos, engY, zPos - engLen * 0.48);
    aircraftGroup.add(fan);
    turbineMeshes.push(fan);
  };

  if (cfg.engines === 1) {
    addEngine(0, -cfg.fuselageLength * 0.48);
  } else if (cfg.engines === 2) {
    addEngine(-cfg.wingspan * 0.22, -0.2);
    addEngine(cfg.wingspan * 0.22, -0.2);
  } else if (cfg.engines === 4) {
    addEngine(-cfg.wingspan * 0.2, -0.3);
    addEngine(cfg.wingspan * 0.2, -0.3);
    addEngine(-cfg.wingspan * 0.36, 0.35);
    addEngine(cfg.wingspan * 0.36, 0.35);
  }

  const leftLight = new THREE.Mesh(
    new THREE.SphereGeometry(0.18, 8, 8),
    new THREE.MeshBasicMaterial({ color: 0xef4444 })
  );
  leftLight.position.set(-cfg.wingspan / 2, wingY, -0.35);
  aircraftGroup.add(leftLight);

  const rightLight = new THREE.Mesh(
    new THREE.SphereGeometry(0.18, 8, 8),
    new THREE.MeshBasicMaterial({ color: 0x22c55e })
  );
  rightLight.position.set(cfg.wingspan / 2, wingY, -0.35);
  aircraftGroup.add(rightLight);

  const gearY = -cfg.fuselageRadius - 0.7;
  const wheelPositions = [
    [0, gearY, -cfg.fuselageLength * 0.35],
    [-cfg.fuselageRadius * 1.45, gearY, 0.45],
    [cfg.fuselageRadius * 1.45, gearY, 0.45]
  ];
  wheelPositions.forEach(([wx, wy, wz]) => {
    const strut = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.11, 1.35, 8),
      metalMat
    );
    strut.position.set(wx, wy + 0.67, wz);
    aircraftGroup.add(strut);

    const wheel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.45, 0.45, 0.3, 14),
      darkMat
    );
    wheel.rotation.z = Math.PI / 2;
    wheel.position.set(wx, wy, wz);
    aircraftGroup.add(wheel);

    gearMeshes.push(strut, wheel);
  });
}

// Persistence & Logging
function loadSavedState() {
  try {
    const raw = localStorage.getItem("rfa_sim_save_v3");
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed.completed)) {
      state.completedLessons = new Set(parsed.completed);
    }
    if (Array.isArray(parsed.logs)) {
      state.logs = parsed.logs;
    }
  } catch (_) {}
}

function saveState() {
  try {
    localStorage.setItem(
      "rfa_sim_save_v3",
      JSON.stringify({
        completed: Array.from(state.completedLessons),
        logs: state.logs.slice(0, 25)
      })
    );
  } catch (_) {}
}

function addLog(text) {
  const timeStr = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  state.logs.unshift(`[${timeStr}] ${text}`);
  state.logs = state.logs.slice(0, 25);
  saveState();
  renderLogs();
}

function speak(text) {
  if (!state.voiceEnabled || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = state.lang === "ru" ? "ru-RU" : state.lang === "en" ? "en-US" : "uz-UZ";
  window.speechSynthesis.speak(utter);
}

// Route Setup
function applyRoute() {
  const route = ROUTES[state.routeId];
  originAirport.position.set(route.start.x, 0, route.start.z);
  destAirport.position.set(route.dest.x, 0, route.dest.z);
  beaconPole.position.set(route.dest.x, 110, route.dest.z);

  document.getElementById("radarRouteInfo").textContent = `${route.originName} → ${route.destName}`;
  resetAircraftToOrigin();
}

function resetAircraftToOrigin() {
  const route = ROUTES[state.routeId];
  const cfg = AIRCRAFT_CONFIGS[state.aircraftId];
  state.arrived = false;
  state.leftMouseDown = false;
  state.dragNorm = { x: 0, y: 0 };
  document.getElementById("arrivalBanner").classList.add("hidden");

  const dx = route.dest.x - route.start.x;
  const dz = route.dest.z - route.start.z;
  const initialYawRad = Math.atan2(-dx, -dz);
  const initialHdg = ((THREE.MathUtils.radToDeg(initialYawRad) % 360) + 360) % 360;

  state.sim = {
    x: route.start.x,
    y: cfg.fuselageRadius + 1.15,
    z: route.start.z,
    speedKt: 0,
    headingDeg: initialHdg,
    pitchDeg: 0,
    rollDeg: 0,
    verticalSpeedFpm: 0,
    throttle: 0,
    fuel: 100,
    gearDown: true,
    flapsDeg: 0
  };
  state.initialHeading = initialHdg;
  state.initialDist = Math.hypot(dx, dz);
}

function getDistToDest() {
  const route = ROUTES[state.routeId];
  return Math.hypot(route.dest.x - state.sim.x, route.dest.z - state.sim.z);
}

// UI Rendering
function renderAircraftList() {
  const listEl = document.getElementById("aircraftList");
  listEl.innerHTML = "";
  Object.values(AIRCRAFT_CONFIGS).forEach((cfg) => {
    const btn = document.createElement("button");
    btn.className = `aircraft-btn ${cfg.id === state.aircraftId ? "active" : ""}`;
    btn.innerHTML = `<span>${cfg.name}</span><span>${cfg.engines}x</span>`;
    btn.onclick = () => {
      state.aircraftId = cfg.id;
      rebuildAircraftModel(cfg);
      renderAircraftList();
      renderAircraftSpecs();
      addLog(`${cfg.name} tanlandi.`);
    };
    listEl.appendChild(btn);
  });
  renderAircraftSpecs();
}

function renderAircraftSpecs() {
  const cfg = AIRCRAFT_CONFIGS[state.aircraftId];
  document.getElementById("aircraftSpecBadge").textContent = cfg.category;
  document.getElementById("aircraftSpecs").innerHTML = `
    Max Speed: <strong>${cfg.maxSpeedKt} kt</strong> · Stall: <strong>${cfg.stallSpeedKt} kt</strong><br/>
    Engines: <strong>${cfg.engines}</strong> · Agility: <strong>${Math.round(cfg.agility * 100)}%</strong>
  `;
}

function renderLessonList() {
  const listEl = document.getElementById("lessonList");
  listEl.innerHTML = "";
  LESSONS.forEach((les, idx) => {
    const done = state.completedLessons.has(les.id);
    const btn = document.createElement("button");
    btn.className = `lesson-item ${idx === state.lessonIndex ? "active" : ""} ${done ? "completed" : ""}`;
    btn.innerHTML = `
      <span class="lesson-num">${done ? "✓" : les.id}</span>
      <span>${les[state.lang].title}</span>
    `;
    btn.onclick = () => selectLesson(idx, true);
    listEl.appendChild(btn);
  });
}

function selectLesson(idx, announce = false) {
  state.lessonIndex = idx;
  state.initialHeading = state.sim.headingDeg;
  renderLessonList();
  renderActiveLesson();
  if (announce) {
    speak(LESSONS[idx][state.lang].voice);
  }
}

function renderActiveLesson() {
  const t = I18N[state.lang];
  const les = LESSONS[state.lessonIndex];
  const loc = les[state.lang];
  const isDone = state.completedLessons.has(les.id);

  document.getElementById("activeLessonTag").textContent = `${les.id} / 10`;
  document.getElementById("activeLessonPts").textContent = `+${les.pts} ball`;
  document.getElementById("lessonTitle").textContent = loc.title;
  document.getElementById("lessonExplain").textContent = loc.explain;
  document.getElementById("lessonTaskDesc").textContent = loc.task;
  document.getElementById("completeTaskBtn").textContent = `${t.completeBtn} (+${les.pts})`;

  const statusEl = document.getElementById("taskStatusText");
  statusEl.textContent = isDone ? t.completed : t.pending;
  statusEl.className = isDone ? "task-done" : "task-pending";

  const totalScore = Array.from(state.completedLessons).reduce((sum, id) => {
    const found = LESSONS.find((l) => l.id === id);
    return sum + (found ? found.pts : 0);
  }, 0);
  document.getElementById("totalScoreBadge").textContent = `${totalScore} / 1000`;
}

function completeCurrentLesson(auto = false) {
  const les = LESSONS[state.lessonIndex];
  if (!state.completedLessons.has(les.id)) {
    state.completedLessons.add(les.id);
    addLog(`${les[state.lang].title} (+${les.pts} ball)`);
    saveState();
  }
  renderLessonList();
  renderActiveLesson();
  if (!auto && state.lessonIndex < LESSONS.length - 1) {
    selectLesson(state.lessonIndex + 1, true);
  }
}

function evaluateLessonProgress() {
  const les = LESSONS[state.lessonIndex];
  const s = state.sim;
  const altFt = Math.max(0, Math.round(s.y * 3.28084));
  const distNow = getDistToDest();

  let pct = 0;
  switch (les.id) {
    case 1:
      pct = Math.min(100, Math.round((s.throttle / 25) * 100));
      break;
    case 2:
      pct = s.flapsDeg > 0 ? 100 : 25;
      break;
    case 3:
      pct = Math.abs(s.pitchDeg) > 3.0 || Math.abs(s.rollDeg) > 4.5 ? 100 : 30;
      break;
    case 4:
      pct = Math.min(100, Math.round((s.speedKt / 50) * 100));
      break;
    case 5:
      pct = Math.min(100, Math.round((altFt / 140) * 100));
      break;
    case 6: {
      const diff = Math.abs(((s.headingDeg - state.initialHeading + 540) % 360) - 180);
      pct = Math.min(100, Math.round((diff / 30) * 100));
      break;
    }
    case 7: {
      const closed = Math.max(0, state.initialDist - distNow);
      pct = Math.min(100, Math.round((closed / Math.max(120, state.initialDist * 0.35)) * 100));
      break;
    }
    case 8:
      pct = Math.min(100, Math.round((altFt / 250) * 100));
      break;
    case 9:
      pct = s.gearDown && distNow < 450 ? 100 : s.gearDown ? 55 : 20;
      break;
    case 10:
      pct = state.arrived ? 100 : Math.max(0, Math.min(90, Math.round((1 - distNow / Math.max(1, state.initialDist)) * 90)));
      break;
  }

  document.getElementById("lessonProgressBar").style.width = `${pct}%`;
  document.getElementById("lessonProgressLabel").textContent = `${pct}%`;

  if (pct >= 100 && !state.completedLessons.has(les.id)) {
    completeCurrentLesson(true);
  }
}

function renderLogs() {
  const ul = document.getElementById("flightLog");
  ul.innerHTML = "";
  if (state.logs.length === 0) {
    ul.innerHTML = `<li>—</li>`;
    return;
  }
  state.logs.forEach((entry) => {
    const li = document.createElement("li");
    li.textContent = entry;
    ul.appendChild(li);
  });
}

function applyLanguage() {
  const t = I18N[state.lang];
  document.getElementById("brandSubtitle").textContent = t.subtitle;
  document.getElementById("aircraftHeading").textContent = t.aircraftHeading;
  document.getElementById("lessonsHeading").textContent = t.lessonsHeading;
  document.getElementById("mouseFlyBtn").textContent = state.mouseFlightEnabled ? t.mouseOn : t.mouseOff;
  document.getElementById("cameraBtn").textContent =
    state.cameraMode === "exterior" ? t.extCam : t.intCam;
  document.getElementById("pauseBtn").textContent = state.paused ? t.resume : t.pause;
  document.getElementById("resumeBtn").textContent = t.resume;
  document.getElementById("pauseTitle").textContent = t.pauseTitle;
  document.getElementById("pauseDesc").textContent = t.pauseDesc;
  document.getElementById("voiceBtn").textContent = state.voiceEnabled ? t.voiceOn : t.voiceOff;
  document.getElementById("helpBtn").textContent = t.helpBtn;
  document.getElementById("taskLabel").textContent = t.taskLabel;
  document.getElementById("resetAircraftBtn").textContent = t.resetBtn;
  document.getElementById("telemetryLogHeading").textContent = t.logHeading;
  document.getElementById("clearSaveBtn").textContent = t.clearBtn;
  document.getElementById("disclaimerBox").textContent = t.disclaimer;
  document.getElementById("helpModalTitle").textContent = t.helpTitle;
  document.getElementById("helpModalBody").innerHTML = t.helpHtml;

  renderLessonList();
  renderActiveLesson();
}

function applyEnvironment() {
  document.body.classList.remove("theme-day", "theme-night", "theme-sunset");
  if (state.timeOfDay === "night") {
    document.body.classList.add("theme-night");
    scene.background = new THREE.Color(0x050b18);
    sunLight.intensity = 0.25;
    hemiLight.intensity = 0.25;
  } else if (state.timeOfDay === "sunset") {
    document.body.classList.add("theme-sunset");
    scene.background = new THREE.Color(0xea580c);
    sunLight.color.setHex(0xfdba74);
    sunLight.intensity = 1.05;
    hemiLight.intensity = 0.65;
  } else if (state.timeOfDay === "sunrise") {
    document.body.classList.add("theme-day");
    scene.background = new THREE.Color(0x7dd3fc);
    sunLight.color.setHex(0xfef08a);
    sunLight.intensity = 1.15;
    hemiLight.intensity = 0.8;
  } else {
    document.body.classList.add("theme-day");
    scene.background = new THREE.Color(0x38bdf8);
    sunLight.color.setHex(0xffffff);
    sunLight.intensity = 1.35;
    hemiLight.intensity = 0.9;
  }

  rainPoints.visible = state.weather === "rain";
  if (state.weather === "fog") {
    scene.fog = new THREE.FogExp2(0x94a3b8, 0.0032);
  } else if (state.weather === "rain") {
    scene.fog = new THREE.FogExp2(0x475569, 0.0018);
  } else {
    scene.fog = null;
  }
}

// Live Radar Map Drawing
function drawRadarMap() {
  const rCanvas = document.getElementById("radarCanvas");
  const ctx = rCanvas.getContext("2d");
  const w = rCanvas.width;
  const h = rCanvas.height;
  const route = ROUTES[state.routeId];
  const s = state.sim;

  ctx.clearRect(0, 0, w, h);

  ctx.strokeStyle = "rgba(56, 189, 248, 0.14)";
  ctx.lineWidth = 1;
  for (let x = 0; x <= w; x += 35) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = 0; y <= h; y += 35) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  const midX = (route.start.x + route.dest.x) * 0.5;
  const midZ = (route.start.z + route.dest.z) * 0.5;
  const span = Math.max(950, Math.hypot(route.dest.x - route.start.x, route.dest.z - route.start.z) * 1.15);
  const scale = (Math.min(w, h) - 36) / span;

  const toMap = (wx, wz) => ({
    mx: w * 0.5 + (wx - midX) * scale,
    my: h * 0.5 + (wz - midZ) * scale
  });

  const pStart = toMap(route.start.x, route.start.z);
  const pDest = toMap(route.dest.x, route.dest.z);
  const pPlane = toMap(s.x, s.z);

  ctx.save();
  ctx.setLineDash([4, 4]);
  ctx.strokeStyle = "#38bdf8";
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(pStart.mx, pStart.my);
  ctx.lineTo(pDest.mx, pDest.my);
  ctx.stroke();
  ctx.restore();

  ctx.fillStyle = "#38bdf8";
  ctx.beginPath();
  ctx.arc(pStart.mx, pStart.my, 4.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.font = "9px monospace";
  ctx.fillText("START", pStart.mx + 6, pStart.my + 3);

  ctx.fillStyle = "#22c55e";
  ctx.beginPath();
  ctx.arc(pDest.mx, pDest.my, 5.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillText("DEST", pDest.mx + 7, pDest.my + 3);

  ctx.save();
  ctx.translate(pPlane.mx, pPlane.my);
  ctx.rotate(-THREE.MathUtils.degToRad(s.headingDeg));
  ctx.fillStyle = "#fde047";
  ctx.beginPath();
  ctx.moveTo(0, -7);
  ctx.lineTo(5, 6);
  ctx.lineTo(0, 3);
  ctx.lineTo(-5, 6);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  const distKm = (getDistToDest() * 0.025).toFixed(1);
  document.getElementById("radarDist").textContent = `${distKm} km`;
  document.getElementById("hudDist").textContent = `${distKm} km`;
}

// Physics & Simulation Loop
function stepPhysics(dt) {
  const cfg = AIRCRAFT_CONFIGS[state.aircraftId];
  const route = ROUTES[state.routeId];
  const s = state.sim;
  const k = state.keys;
  const t = I18N[state.lang];

  if (k["KeyR"]) s.throttle = Math.min(100, s.throttle + 38 * dt);
  if (k["KeyF"]) s.throttle = Math.max(0, s.throttle - 38 * dt);

  const distToDest = Math.hypot(route.dest.x - s.x, route.dest.z - s.z);
  const groundMinY = cfg.fuselageRadius + 1.15;

  if (distToDest < 85 && s.y <= groundMinY + 3.5 && s.speedKt < 65) {
    s.throttle = 0;
    s.speedKt = Math.max(0, s.speedKt - 26 * dt);
    s.y = groundMinY;
    s.pitchDeg = 0;
    s.rollDeg = 0;
    if (!state.arrived && s.speedKt < 2) {
      state.arrived = true;
      s.speedKt = 0;
      const banner = document.getElementById("arrivalBanner");
      banner.textContent = t.arrivedMsg;
      banner.classList.remove("hidden");
      addLog(`${route.destName} aeroportiga muvaffaqiyatli qo‘nildi va to‘xtadi.`);
      speak(t.arrivedMsg);
    }
  }

  if (s.throttle > 1 && s.fuel > 0) {
    s.fuel = Math.max(0, s.fuel - cfg.fuelBurnPerSec * (s.throttle / 100) * dt);
  }
  const effectiveThrottle = s.fuel <= 0 ? 0 : s.throttle;

  // Pitch, Roll, Yaw inputs:
  // Holding Left Mouse Button + pulling DOWN (+dragNorm.y) => Pitch UP (+pitchInput)
  // Holding Left Mouse Button + pushing UP (-dragNorm.y) => Pitch DOWN (-pitchInput)
  let pitchInput = 0;
  let rollInput = 0;
  let yawInput = 0;

  if (k["KeyS"]) pitchInput += 1;
  if (k["KeyW"]) pitchInput -= 1;
  if (k["KeyA"]) rollInput += 1;
  if (k["KeyD"]) rollInput -= 1;
  if (k["KeyQ"]) yawInput += 1;
  if (k["KeyE"]) yawInput -= 1;

  if (state.mouseFlightEnabled && state.leftMouseDown) {
    rollInput += -state.dragNorm.x * 1.1;
    pitchInput += state.dragNorm.y * 1.1;
  }

  pitchInput = Math.max(-1, Math.min(1, pitchInput));
  rollInput = Math.max(-1, Math.min(1, rollInput));
  yawInput = Math.max(-1, Math.min(1, yawInput));

  const yokeDot = document.getElementById("yokeDot");
  yokeDot.style.left = `${50 - rollInput * 36}%`;
  yokeDot.style.top = `${50 + pitchInput * 32}%`;

  const onGround = s.y <= groundMinY + 0.08 && s.speedKt < cfg.stallSpeedKt + 10;

  const targetMaxSpeed = cfg.maxSpeedKt * (effectiveThrottle / 100);
  const accelRate = ((targetMaxSpeed - s.speedKt) * 0.5) / cfg.inertia;
  s.speedKt = Math.max(0, Math.min(cfg.maxSpeedKt * 1.1, s.speedKt + accelRate * dt));

  const pitchAuthority = (onGround ? 0.55 : 1.05) * cfg.agility;
  const targetPitch = onGround
    ? Math.max(0, pitchInput * 10)
    : Math.max(-28, Math.min(30, pitchInput * 24));
  s.pitchDeg += (targetPitch - s.pitchDeg) * Math.min(1, (dt * 3.8) / cfg.inertia) * pitchAuthority;

  const targetRoll = onGround ? 0 : Math.max(-55, Math.min(55, rollInput * 45));
  s.rollDeg += (targetRoll - s.rollDeg) * Math.min(1, dt * 4.2) * cfg.agility;

  const bankTurnRate = onGround ? 0 : -Math.sin(THREE.MathUtils.degToRad(s.rollDeg)) * 42 * cfg.agility;
  const rudderTurnRate = yawInput * (onGround ? 28 : 16) * cfg.agility;
  s.headingDeg = (s.headingDeg + (bankTurnRate + rudderTurnRate) * dt + 360) % 360;

  const flapLiftBonus = s.flapsDeg * 0.005;
  const liftFactor = (s.speedKt / cfg.stallSpeedKt) ** 2 + flapLiftBonus;
  const climbComponent = Math.sin(THREE.MathUtils.degToRad(s.pitchDeg)) * s.speedKt * 9.5 * cfg.climbRateFactor;
  const gravitySink = s.y > groundMinY + 0.1 && liftFactor < 0.82 ? -520 * (1 - liftFactor) : 0;

  const targetVs = s.y <= groundMinY + 0.05 && climbComponent <= 0 ? 0 : climbComponent + gravitySink;
  s.verticalSpeedFpm += (targetVs - s.verticalSpeedFpm) * Math.min(1, dt * 4.5);

  const speedMps = s.speedKt * 0.514444;
  const hdgRad = THREE.MathUtils.degToRad(s.headingDeg);
  const forwardX = -Math.sin(hdgRad);
  const forwardZ = -Math.cos(hdgRad);

  s.x += forwardX * speedMps * dt * 0.72;
  s.z += forwardZ * speedMps * dt * 0.72;
  s.y += (s.verticalSpeedFpm / 196.85) * dt * 0.52;

  if (s.y < groundMinY) {
    s.y = groundMinY;
    if (s.verticalSpeedFpm < 0) s.verticalSpeedFpm = 0;
    if (s.pitchDeg < 0) s.pitchDeg = 0;
  }

  turbineMeshes.forEach((fan) => {
    fan.rotation.z += (0.2 + (effectiveThrottle / 100) * 1.4) * dt * 25;
  });

  const alertEl = document.getElementById("alertBanner");
  const isStalling = s.y > groundMinY + 2 && s.speedKt < cfg.stallSpeedKt * 0.75 && s.pitchDeg > 10;
  if (isStalling) {
    alertEl.textContent = t.stallAlert;
    alertEl.classList.remove("hidden");
  } else if (s.fuel < 12) {
    alertEl.textContent = t.lowFuelAlert;
    alertEl.classList.remove("hidden");
  } else {
    alertEl.classList.add("hidden");
  }

  aircraftGroup.position.set(s.x, s.y, s.z);
  aircraftGroup.rotation.order = "YXZ";
  aircraftGroup.rotation.y = hdgRad;
  aircraftGroup.rotation.x = THREE.MathUtils.degToRad(s.pitchDeg);
  aircraftGroup.rotation.z = THREE.MathUtils.degToRad(s.rollDeg);

  gearMeshes.forEach((m) => {
    m.visible = s.gearDown;
  });

  if (state.weather === "rain") {
    const pos = rainGeo.attributes.position;
    for (let i = 0; i < rainCount; i++) {
      let py = pos.getY(i) - 58 * dt;
      if (py < 0) py = 115;
      pos.setY(i, py);
    }
    pos.needsUpdate = true;
  }

  if (state.cameraMode === "cockpit") {
    const offset = new THREE.Vector3(0, cfg.fuselageRadius * 0.68, -cfg.fuselageLength * 0.28);
    offset.applyAxisAngle(new THREE.Vector3(0, 1, 0), hdgRad);
    camera.position.set(s.x + offset.x, s.y + offset.y, s.z + offset.z);
    const lookTarget = new THREE.Vector3(
      s.x + forwardX * 50,
      s.y + Math.sin(THREE.MathUtils.degToRad(s.pitchDeg)) * 28 + cfg.fuselageRadius * 0.4,
      s.z + forwardZ * 50
    );
    camera.lookAt(lookTarget);
  } else {
    const dist = 17 + cfg.fuselageLength * 0.55;
    const cx = s.x + Math.sin(state.camYaw) * Math.cos(state.camPitch) * dist;
    const cy = Math.max(1.4, s.y + Math.sin(state.camPitch) * dist + 2.4);
    const cz = s.z + Math.cos(state.camYaw) * Math.cos(state.camPitch) * dist;
    camera.position.set(cx, cy, cz);
    camera.lookAt(s.x, s.y + 1.0, s.z);
  }

  updateHUD(onGround);
  drawRadarMap();
  evaluateLessonProgress();
}

function updateHUD(onGround) {
  const s = state.sim;
  const altFt = Math.max(0, Math.round(s.y * 3.28084));
  const spdKt = Math.round(s.speedKt);
  const hdgStr = String(Math.round(s.headingDeg)).padStart(3, "0") + "°";
  const pwrRound = Math.round(s.throttle);
  const fuelRound = Math.round(s.fuel);

  document.getElementById("hudSpeed").textContent = `${spdKt} kt`;
  document.getElementById("hudAlt").textContent = `${altFt} ft`;
  document.getElementById("hudHdg").textContent = hdgStr;
  document.getElementById("hudPwr").textContent = `${pwrRound}%`;
  document.getElementById("hudFuel").textContent = `${fuelRound}%`;
  document.getElementById("hudGear").textContent = s.gearDown ? "DOWN" : "UP";
  document.getElementById("hudFlaps").textContent = `${s.flapsDeg}°`;

  document.getElementById("cockpitSpd").textContent = `${spdKt} kt`;
  document.getElementById("cockpitAlt").textContent = `${altFt} ft`;
  document.getElementById("cockpitHdg").textContent = hdgStr;
  document.getElementById("cockpitEng").textContent = `${pwrRound}%`;

  document.getElementById("fuelBar").style.width = `${fuelRound}%`;
  document.getElementById("fuelPctText").textContent = `${fuelRound}%`;
  document.getElementById("pwrBar").style.width = `${pwrRound}%`;
  document.getElementById("pwrPctText").textContent = `${pwrRound}%`;

  const gearFlag = document.getElementById("gearFlag");
  gearFlag.textContent = `GEAR: ${s.gearDown ? "DOWN" : "UP"}`;
  gearFlag.className = `flag-pill ${s.gearDown ? "flag-on" : ""}`;
  document.getElementById("flapFlag").textContent = `FLAPS: ${s.flapsDeg}°`;
  document.getElementById("phaseFlag").textContent = state.arrived
    ? "PHASE: ARRIVED"
    : onGround
    ? "PHASE: RUNWAY"
    : "PHASE: IN FLIGHT";

  const horizonBall = document.getElementById("horizonBall");
  horizonBall.style.transform = `rotate(${s.rollDeg}deg) translateY(${s.pitchDeg * 0.6}px)`;
  document.getElementById("attText").textContent = `Pitch ${Math.round(s.pitchDeg)}° | Roll ${Math.round(s.rollDeg)}°`;
}

// Event Listeners
window.addEventListener("keydown", (e) => {
  if (e.code === "KeyH") {
    document.getElementById("helpModal").classList.toggle("hidden");
    return;
  }
  if (e.code === "KeyG") {
    state.sim.gearDown = !state.sim.gearDown;
    return;
  }
  if (e.code === "KeyC") {
    state.sim.flapsDeg = state.sim.flapsDeg === 0 ? 15 : state.sim.flapsDeg === 15 ? 30 : 0;
    return;
  }
  state.keys[e.code] = true;
});

window.addEventListener("keyup", (e) => {
  state.keys[e.code] = false;
});

canvas.addEventListener("mousedown", (e) => {
  if (e.button === 0) {
    state.leftMouseDown = true;
    state.dragStart = { x: e.clientX, y: e.clientY };
    state.dragNorm = { x: 0, y: 0 };
  }
});

window.addEventListener("mouseup", (e) => {
  if (e.button === 0) {
    state.leftMouseDown = false;
    state.dragNorm = { x: 0, y: 0 };
  }
});

window.addEventListener("mousemove", (e) => {
  if (!state.leftMouseDown) return;
  const dx = e.clientX - state.dragStart.x;
  const dy = e.clientY - state.dragStart.y;
  state.dragNorm.x = Math.max(-1, Math.min(1, dx / 110));
  state.dragNorm.y = Math.max(-1, Math.min(1, dy / 110));
});

canvas.addEventListener(
  "wheel",
  (e) => {
    e.preventDefault();
    const delta = e.deltaY < 0 ? 6 : -6;
    state.sim.throttle = Math.max(0, Math.min(100, state.sim.throttle + delta));
  },
  { passive: false }
);

document.getElementById("mouseFlyBtn").addEventListener("click", (e) => {
  state.mouseFlightEnabled = !state.mouseFlightEnabled;
  e.currentTarget.classList.toggle("active", state.mouseFlightEnabled);
  applyLanguage();
});

document.getElementById("routeSelect").addEventListener("change", (e) => {
  state.routeId = e.target.value;
  applyRoute();
  addLog(`Marshrut: ${ROUTES[state.routeId].originName} → ${ROUTES[state.routeId].destName}`);
});

document.querySelectorAll("#langGroup button").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#langGroup button").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.lang = btn.dataset.lang;
    applyLanguage();
  });
});

document.getElementById("timeSelect").addEventListener("change", (e) => {
  state.timeOfDay = e.target.value;
  applyEnvironment();
});

document.getElementById("weatherSelect").addEventListener("change", (e) => {
  state.weather = e.target.value;
  applyEnvironment();
});

document.getElementById("cameraBtn").addEventListener("click", () => {
  state.cameraMode = state.cameraMode === "exterior" ? "cockpit" : "exterior";
  applyLanguage();
});

function togglePause() {
  state.paused = !state.paused;
  document.getElementById("pauseOverlay").classList.toggle("hidden", !state.paused);
  applyLanguage();
}

document.getElementById("pauseBtn").addEventListener("click", togglePause);
document.getElementById("resumeBtn").addEventListener("click", togglePause);

document.getElementById("voiceBtn").addEventListener("click", (e) => {
  state.voiceEnabled = !state.voiceEnabled;
  e.currentTarget.classList.toggle("active", state.voiceEnabled);
  applyLanguage();
});

document.getElementById("helpBtn").addEventListener("click", () => {
  document.getElementById("helpModal").classList.remove("hidden");
});

document.getElementById("closeHelpBtn").addEventListener("click", () => {
  document.getElementById("helpModal").classList.add("hidden");
});

document.getElementById("completeTaskBtn").addEventListener("click", () => {
  completeCurrentLesson(false);
});

document.getElementById("resetAircraftBtn").addEventListener("click", () => {
  resetAircraftToOrigin();
  addLog("Samolyot boshlang‘ich aeroportga qaytarildi.");
});

document.getElementById("clearSaveBtn").addEventListener("click", () => {
  state.completedLessons.clear();
  state.logs = [];
  saveState();
  renderLessonList();
  renderActiveLesson();
  renderLogs();
});

function resizeRenderer() {
  const wrap = document.getElementById("canvasContainer");
  const w = wrap.clientWidth;
  const h = wrap.clientHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}

window.addEventListener("resize", resizeRenderer);

// Init
loadSavedState();
rebuildAircraftModel(AIRCRAFT_CONFIGS[state.aircraftId]);
applyRoute();
renderAircraftList();
renderLessonList();
renderActiveLesson();
renderLogs();
applyLanguage();
applyEnvironment();
resizeRenderer();

let lastTime = performance.now();
function animate(now) {
  requestAnimationFrame(animate);
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;

  if (!state.paused) {
    stepPhysics(dt);
  }
  renderer.render(scene, camera);
}
requestAnimationFrame(animate);