/* Saturn V — içerik verisi / content data.
   Rakamlar yaklaşık değerlerdir; kaynak: NASA, Saturn V Flight Manual, Apollo Flight Journal.
   Figures are approximate; sources: NASA, Saturn V Flight Manual, Apollo Flight Journal. */
import type { Rocket } from "./types";
import { saturnVComponents } from "./saturn-v-components";

const saturnV: Rocket = {
  id: "saturn-v",
  name: "Saturn V",
  country: "us",
  agency: "nasa",
  heroImage: "assets/img/saturn-v/apollo11-launch.jpg",
  heroPosition: "center 30%",
  tagline: {
    tr: "İnsanlığı Ay'a taşıyan, bugüne dek başarıyla uçmuş en güçlü roketlerden biri.",
    en: "The rocket that carried humanity to the Moon — one of the most powerful ever flown successfully."
  },

  stats: [
    { key: "height",   value: 110.6, unit: "m",   decimals: 1, label: { tr: "Yükseklik", en: "Height" } },
    { key: "mass",     value: 2970,  unit: "t",   label: { tr: "Kalkış kütlesi", en: "Liftoff mass" } },
    { key: "thrust",   value: 35.1,  unit: "MN",  decimals: 1, label: { tr: "Kalkış itkisi", en: "Liftoff thrust" } },
    { key: "leo",      value: 140,   unit: "t",   label: { tr: "Alçak yörüngeye yük", en: "Payload to LEO" } },
    { key: "tli",      value: 48.6,  unit: "t",   decimals: 1, label: { tr: "Ay'a yük (TLI)", en: "Payload to the Moon (TLI)" } },
    { key: "launches", value: 13,    unit: "",    label: { tr: "Fırlatma", en: "Launches" } }
  ],

  facts: [
    { k: { tr: "Görev", en: "Function" }, v: { tr: "Süper ağır sınıf, insanlı Ay roketi", en: "Super heavy-lift crewed lunar launch vehicle" } },
    { k: { tr: "Ülke", en: "Country" }, v: { tr: "ABD", en: "United States" } },
    { k: { tr: "Kurum", en: "Agency" }, v: { tr: "NASA — Marshall Uzay Uçuş Merkezi", en: "NASA — Marshall Space Flight Center" } },
    { k: { tr: "Baş tasarımcı", en: "Chief architect" }, v: { tr: "Wernher von Braun", en: "Wernher von Braun" } },
    { k: { tr: "Üreticiler", en: "Manufacturers" }, v: { tr: "Boeing (S-IC), North American Aviation (S-II), Douglas (S-IVB), IBM (Alet Birimi)", en: "Boeing (S-IC), North American Aviation (S-II), Douglas (S-IVB), IBM (Instrument Unit)" } },
    { k: { tr: "Aşama sayısı", en: "Stages" }, v: { tr: "3 (Skylab uçuşunda 2)", en: "3 (2 on the Skylab flight)" } },
    { k: { tr: "Çap", en: "Diameter" }, v: { tr: "10,1 m", en: "10.1 m (33 ft)" } },
    { k: { tr: "Hizmet yılları", en: "Service years" }, v: { tr: "1967 – 1973", en: "1967 – 1973" } },
    { k: { tr: "Fırlatma yeri", en: "Launch site" }, v: { tr: "Kennedy Uzay Merkezi, LC-39A / 39B", en: "Kennedy Space Center, LC-39A / 39B" } },
    { k: { tr: "Sonuç", en: "Record" }, v: { tr: "13 fırlatma: 12 başarılı, 1 kısmi başarısızlık (Apollo 6)", en: "13 launches: 12 successes, 1 partial failure (Apollo 6)" } },
    { k: { tr: "Fırlatma başı maliyet", en: "Cost per launch" }, v: { tr: "≈ 185 milyon $ (1969 doları)", en: "≈ $185 million (1969 dollars)" } }
  ],

  overview: {
    tr: [
      "Saturn V, NASA'nın Apollo programı için geliştirdiği üç aşamalı, sıvı yakıtlı süper ağır fırlatma aracıdır. Wernher von Braun yönetimindeki Marshall Uzay Uçuş Merkezi'nde tasarlanmış; aşamaları Boeing, North American Aviation ve Douglas Aircraft tarafından, rehberlik bilgisayarını taşıyan Alet Birimi ise IBM tarafından üretilmiştir.",
      "Roket, 1967–1973 arasında 13 kez fırlatıldı. Bunların dokuzu astronotları Ay'a götürdü; altı görevde toplam 12 kişi Ay yüzeyinde yürüdü. Son uçuşunda ise ABD'nin ilk uzay istasyonu Skylab'ı yörüngeye taşıdı.",
      "İlk aşamadaki beş F-1 motoru kalkışta yaklaşık 35 meganewton itki üretiyordu. Saturn V, alçak Dünya yörüngesine 140 ton taşıyabiliyordu ve uzun yıllar boyunca uçmuş en yüksek, en ağır ve en güçlü roket olarak kaldı. Tek bir insan kaybı ya da yük kaybı yaşanmadan emekliye ayrıldı."
    ],
    en: [
      "Saturn V is a three-stage, liquid-fuelled super heavy-lift launch vehicle developed by NASA for the Apollo programme. It was designed at the Marshall Space Flight Center under Wernher von Braun; its stages were built by Boeing, North American Aviation and Douglas Aircraft, while IBM built the Instrument Unit that carried its guidance computer.",
      "The rocket was launched 13 times between 1967 and 1973. Nine of those flights carried astronauts to the Moon, and on six of them a total of 12 people walked on its surface. On its final flight it lifted Skylab, America's first space station, into orbit.",
      "The five F-1 engines of the first stage produced about 35 meganewtons of thrust at liftoff. Saturn V could lift 140 tonnes to low Earth orbit and for decades remained the tallest, heaviest and most powerful rocket ever flown. It was retired without ever losing a crew or a payload."
    ]
  },

  /* ---------- Aşama gezgini / Stage explorer ----------
     Geometri metre cinsindendir; renderer bunu SVG'ye çevirir.
     Geometry is in metres; the renderer turns it into SVG.
     shape: "cyl" (silindir / kesik koni), "cone" (burun), "tower" (kaçış kulesi) */
  vehicle: {
    totalHeight: 110.6,
    maxDiameter: 10.1,
    stages: [
      {
        id: "s-ic",
        name: "S-IC",
        short: { tr: "1. aşama", en: "Stage 1" },
        color: "#ff8a3d",
        segments: [
          { shape: "engines", h: 4.2, d: 10.1, count: 5, bell: 3.6 },
          { shape: "cyl", h: 37.9, d: 10.1, livery: "sic" }
        ],
        summary: {
          tr: "Kalkıştan yaklaşık 67 km irtifaya kadar roketi taşıyan dev ilk aşama. Beş F-1 motoru saniyede yaklaşık 13 ton yakıt yakıyordu.",
          en: "The giant first stage that lifted the vehicle to about 67 km. Its five F-1 engines burned roughly 13 tonnes of propellant every second."
        },
        specs: [
          ["maker", "Boeing"],
          ["length", "42,1 m", "42.1 m"],
          ["diameter", "10,1 m", "10.1 m"],
          ["engines", "5 × Rocketdyne F-1", "5 × Rocketdyne F-1"],
          ["propellant", "RP-1 (kerosen) / sıvı oksijen", "RP-1 (kerosene) / liquid oxygen"],
          ["thrust", "≈ 34 000 kN (deniz seviyesi)", "≈ 34,000 kN (sea level)"],
          ["burn", "≈ 160 s", "≈ 160 s"],
          ["mass", "≈ 2 290 t dolu / 131 t boş", "≈ 2,290 t fuelled / 131 t empty"]
        ]
      },
      {
        id: "s-ii",
        name: "S-II",
        short: { tr: "2. aşama", en: "Stage 2" },
        color: "#ffd166",
        segments: [
          { shape: "cyl", h: 5.6, d: 10.1, livery: "interstage", part: "s-ii-interstage" },
          { shape: "cyl", h: 19.3, d: 10.1, livery: "sii" }
        ],
        engines: { at: 5.6, xs: [-3.0, 0, 3.0], bell: 1.9, length: 3.2 },
        summary: {
          tr: "Sıvı hidrojen yakan ikinci aşama, roketi neredeyse yörünge hızına çıkarıyordu. Alt kısmındaki ara bölüm (interstage) ateşlemeden yaklaşık 30 saniye sonra ayrı olarak atılıyordu.",
          en: "The liquid-hydrogen second stage pushed the vehicle to nearly orbital velocity. The interstage ring at its base was jettisoned separately about 30 seconds after ignition."
        },
        specs: [
          ["maker", "North American Aviation"],
          ["length", "24,9 m (ara bölüm dahil)", "24.9 m (incl. interstage)"],
          ["diameter", "10,1 m", "10.1 m"],
          ["engines", "5 × Rocketdyne J-2", "5 × Rocketdyne J-2"],
          ["propellant", "Sıvı hidrojen / sıvı oksijen", "Liquid hydrogen / liquid oxygen"],
          ["thrust", "≈ 5 100 kN (vakum)", "≈ 5,100 kN (vacuum)"],
          ["burn", "≈ 360–390 s", "≈ 360–390 s"],
          ["mass", "≈ 480 t dolu / 36 t boş", "≈ 480 t fuelled / 36 t empty"]
        ]
      },
      {
        id: "s-ivb",
        name: "S-IVB",
        short: { tr: "3. aşama", en: "Stage 3" },
        color: "#7bdff2",
        segments: [
          { shape: "cyl", h: 5.9, d: 10.1, dTop: 6.6, livery: "sivb-aft", part: "s-ivb-interstage" },
          { shape: "cyl", h: 11.9, d: 6.6, livery: "sivb" }
        ],
        engines: { at: 5.9, xs: [0], bell: 1.9, length: 3.2 },
        summary: {
          tr: "Tek J-2 motorlu üçüncü aşama iki kez ateşlendi: önce Dünya park yörüngesine girmek, sonra Ay'a geçiş (TLI) yakışı için. Yeniden ateşlenebilmesi Ay görevlerinin anahtarıydı.",
          en: "The single-J-2 third stage fired twice: once to reach a parking orbit around Earth, then again for translunar injection (TLI). Its ability to restart was key to every lunar mission."
        },
        specs: [
          ["maker", "Douglas Aircraft"],
          ["length", "17,8 m", "17.8 m"],
          ["diameter", "6,6 m", "6.6 m"],
          ["engines", "1 × Rocketdyne J-2", "1 × Rocketdyne J-2"],
          ["propellant", "Sıvı hidrojen / sıvı oksijen", "Liquid hydrogen / liquid oxygen"],
          ["thrust", "≈ 1 000 kN (vakum)", "≈ 1,000 kN (vacuum)"],
          ["burn", "≈ 150 s + 350 s (iki yakış)", "≈ 150 s + 350 s (two burns)"],
          ["mass", "≈ 120 t dolu / 10 t boş", "≈ 120 t fuelled / 10 t empty"]
        ]
      },
      {
        id: "iu",
        name: { tr: "Alet Birimi", en: "Instrument Unit" },
        short: { tr: "Beyin", en: "The brain" },
        color: "#c3a6ff",
        segments: [ { shape: "cyl", h: 0.9, d: 6.6, livery: "iu" } ],
        summary: {
          tr: "Roketin 'beyni'. IBM yapımı LVDC bilgisayarı, jiroskoplar ve telemetri sistemleriyle tüm uçuş boyunca rehberlik ve kontrolü sağlıyordu.",
          en: "The rocket's 'brain'. IBM's Launch Vehicle Digital Computer, gyroscopes and telemetry systems handled guidance and control for the whole ascent."
        },
        specs: [
          ["maker", "IBM"],
          ["length", "0,9 m", "0.9 m"],
          ["diameter", "6,6 m", "6.6 m"],
          ["mass", "≈ 2 t", "≈ 2 t"],
          ["role", "Rehberlik, navigasyon, kontrol (LVDC)", "Guidance, navigation & control (LVDC)"]
        ]
      },
      {
        id: "spacecraft",
        name: { tr: "Apollo Uzay Aracı", en: "Apollo Spacecraft" },
        short: { tr: "Faydalı yük", en: "Payload" },
        color: "#a0e7a0",
        segments: [
          { shape: "cyl", h: 8.5, d: 6.6, dTop: 3.9, livery: "sla", part: "sla" },
          { shape: "cyl", h: 4.0, d: 3.9, livery: "sm" },
          { shape: "cone", h: 3.2, d: 3.9, dTop: 0.9, livery: "cm" }
        ],
        engines: { at: 8.5, xs: [0], bell: 2.4, length: 2.9 },
        summary: {
          tr: "Konik adaptör (SLA) içinde Ay Modülü (Grumman), üstünde Servis Modülü ve mürettebatın oturduğu Komuta Modülü (North American) bulunuyordu. Ay'a gidip dönen tek parça buydu.",
          en: "The conical adapter (SLA) housed the Lunar Module (Grumman); above sat the Service Module and the Command Module (North American) where the crew rode. This was the only part that went to the Moon and back."
        },
        specs: [
          ["maker", "North American Rockwell (CSM), Grumman (LM)"],
          ["length", "≈ 15,7 m", "≈ 15.7 m"],
          ["mass", "≈ 45 t (Ay'a giden toplam)", "≈ 45 t (total sent to the Moon)"],
          ["crew", "3 astronot", "3 astronauts"],
          ["role", "CM: mürettebat · SM: güç ve itki · LM: Ay'a iniş", "CM: crew · SM: power & propulsion · LM: lunar landing"]
        ]
      },
      {
        id: "les",
        name: { tr: "Kaçış Kulesi (LES)", en: "Launch Escape System" },
        short: { tr: "Güvenlik", en: "Safety" },
        color: "#ff6b6b",
        segments: [ { shape: "tower", h: 9.2, d: 0.9 } ],
        summary: {
          tr: "Kalkışta bir arıza olursa Komuta Modülünü saniyeler içinde roketten uzağa çekecek katı yakıtlı kaçış roketi. Hiç kullanılmadı; ikinci aşama ateşlendikten sonra atılıyordu.",
          en: "A solid-fuel escape rocket that would yank the Command Module away from a failing booster within seconds. It was never needed and was jettisoned after second-stage ignition."
        },
        specs: [
          ["maker", "Lockheed Propulsion (motor)"],
          ["length", "≈ 10 m", "≈ 10 m"],
          ["thrust", "≈ 650 kN (kaçış motoru)", "≈ 650 kN (escape motor)"],
          ["role", "Acil durumda mürettebatı kurtarma", "Crew rescue in an emergency"]
        ]
      }
    ],
    flightTitle: { tr: "Uçuş Profili — Apollo 11", en: "Flight Profile — Apollo 11" },
    /* Apollo 11 uçuş profili (yaklaşık) / Apollo 11 flight profile (approx.) */
    flight: [
      { t: "T+0:00",    alt: 0,     vel: 0,     active: "s-ic",  title: { tr: "Kalkış", en: "Liftoff" }, text: { tr: "Beş F-1 motoru tam güce ulaşır, tutucu kollar bırakır. Roket kuleyi ~12 saniyede geçer.", en: "All five F-1s reach full thrust and the hold-down arms release. The rocket clears the tower in about 12 seconds." } },
      { t: "T+1:23",    alt: 13,    vel: 0.5,   active: "s-ic",  title: { tr: "Maksimum dinamik basınç", en: "Max Q" }, text: { tr: "Aerodinamik yükün en yüksek olduğu an.", en: "The moment of peak aerodynamic stress on the vehicle." } },
      { t: "T+2:15",    alt: 44,    vel: 2.0,   active: "s-ic",  title: { tr: "Merkez motor kapanması", en: "Centre engine cutoff" }, text: { tr: "İvmeyi sınırlamak için ortadaki F-1 erken kapatılır.", en: "The centre F-1 is shut down early to limit acceleration." } },
      { t: "T+2:42",    alt: 67,    vel: 2.7,   active: "s-ii",  drop: ["s-ic"], title: { tr: "S-IC ayrılması", en: "S-IC separation" }, text: { tr: "Birinci aşama ayrılır ve Atlantik'e düşer. S-II'nin beş J-2 motoru ateşlenir.", en: "The first stage separates and falls into the Atlantic. The five J-2s of the S-II ignite." } },
      { t: "T+3:12",    alt: 90,    vel: 2.8,   active: "s-ii",  drop: ["s-ii-interstage"], title: { tr: "Ara bölüm atılır", en: "Interstage jettison" }, text: { tr: "S-II'nin alt halkası ayrılır.", en: "The S-II's aft interstage ring drops away." } },
      { t: "T+3:17",    alt: 95,    vel: 2.9,   active: "s-ii",  drop: ["les"], title: { tr: "Kaçış kulesi atılır", en: "Escape tower jettison" }, text: { tr: "Artık gerekmeyen LES, koruyucu kılıfla birlikte fırlatılır.", en: "No longer needed, the LES is fired away together with the boost cover." } },
      { t: "T+9:09",    alt: 176,   vel: 6.9,   active: "s-ivb", drop: ["s-ii", "s-ivb-interstage"], title: { tr: "S-II ayrılması", en: "S-II separation" }, text: { tr: "İkinci aşama ayrılır; S-IVB ilk kez ateşlenir.", en: "The second stage separates; the S-IVB fires for the first time." } },
      { t: "T+11:39",   alt: 191,   vel: 7.8,   active: null,    title: { tr: "Park yörüngesi", en: "Earth parking orbit" }, text: { tr: "S-IVB kapanır. Araç ~190 km'lik yörüngede sistem kontrolleri yapar.", en: "The S-IVB shuts down. The stack checks its systems in a ~190 km orbit." } },
      { t: "T+2:44:16", alt: 334,   vel: 10.8,  active: "s-ivb", title: { tr: "Ay'a geçiş yakışı (TLI)", en: "Translunar injection" }, text: { tr: "S-IVB yeniden ateşlenir ve ~6 dakikada aracı Ay'a giden yola sokar.", en: "The S-IVB reignites and, in about six minutes, sends the stack on its way to the Moon." } },
      { t: "T+3:17:00", alt: 7000,  vel: 7.6,   active: null,    drop: ["s-ivb", "iu", "sla"], title: { tr: "Ayrılma ve kenetlenme", en: "Separation & docking" }, text: { tr: "CSM ayrılır, döner, Ay Modülü'ne kenetlenip onu S-IVB'den çeker. Uzay aracı Ay'a tek başına devam eder.", en: "The CSM separates, turns around, docks with the Lunar Module and pulls it free of the S-IVB. The spacecraft continues to the Moon alone." } }
    ]
  },

  components: saturnVComponents,
  featuredMission: "apollo-11",

  /* ---------- Kişiler / People ---------- */
  people: {
    borman: "Frank Borman", lovell: "Jim Lovell", anders: "William Anders",
    mcdivitt: "James McDivitt", scott: "David Scott", schweickart: "Russell Schweickart",
    stafford: "Thomas Stafford", young: "John Young", cernan: "Eugene Cernan",
    armstrong: "Neil Armstrong", collins: "Michael Collins", aldrin: "Buzz Aldrin",
    conrad: "Charles \"Pete\" Conrad", gordon: "Richard Gordon", bean: "Alan Bean",
    swigert: "Jack Swigert", haise: "Fred Haise",
    shepard: "Alan Shepard", roosa: "Stuart Roosa", mitchell: "Edgar Mitchell",
    worden: "Alfred Worden", irwin: "James Irwin",
    mattingly: "Ken Mattingly", duke: "Charles Duke",
    evans: "Ronald Evans", schmitt: "Harrison Schmitt"
  },

  /* ---------- Görevler / Missions ---------- */
  missions: [
    {
      id: "apollo-4", name: "Apollo 4", serial: "AS-501", date: "1967-11-09", type: "test", outcome: "success",
      image: "assets/img/saturn-v/apollo4-launch.jpg",
      summary: { tr: "Saturn V'in ilk uçuşu. Tüm aşamaların birlikte ('all-up') test edildiği cesur bir karardı ve kusursuz geçti.", en: "Saturn V's maiden flight. Testing every stage together ('all-up') was a bold decision — and it worked flawlessly." },
      highlights: { tr: ["İlk 'all-up' test", "Komuta Modülü Ay dönüş hızında atmosfere girdi", "Fırlatmanın sesi 5 km uzaktaki basın binasını sarstı"], en: ["First all-up test", "Command Module re-entered at lunar-return speed", "The roar shook the press building 5 km away"] }
    },
    {
      id: "apollo-6", name: "Apollo 6", serial: "AS-502", date: "1968-04-04", type: "test", outcome: "partial",
      image: "assets/img/saturn-v/apollo6-launch.jpg",
      summary: { tr: "İkinci ve son insansız test. Pogo titreşimi, S-II'de iki motorun erken kapanması ve S-IVB'nin yeniden ateşlenememesi yaşandı; sorunlar sonraki uçuşlardan önce giderildi.", en: "The second and last uncrewed test. It suffered pogo oscillation, two early S-II engine shutdowns and an S-IVB that failed to restart — all fixed before the next flight." },
      highlights: { tr: ["Saturn V'in tek kısmi başarısızlığı", "Pogo sorunu teşhis edilip çözüldü"], en: ["Saturn V's only partial failure", "Pogo problem diagnosed and solved"] }
    },
    {
      id: "apollo-8", name: "Apollo 8", serial: "AS-503", date: "1968-12-21", type: "crewed", outcome: "success", key: true,
      image: "assets/img/saturn-v/earthrise.jpg",
      crew: [["borman", "CDR"], ["lovell", "CMP"], ["anders", "LMP"]],
      summary: { tr: "Saturn V'in ilk insanlı uçuşu ve insanların Dünya yörüngesinden ilk kez ayrıldığı görev. Ekip Ay'ın etrafında 10 tur attı ve ünlü 'Earthrise' fotoğrafını çekti.", en: "Saturn V's first crewed flight and the first time humans left Earth orbit. The crew made 10 orbits of the Moon and took the famous 'Earthrise' photograph." },
      highlights: { tr: ["Ay yörüngesine giren ilk insanlar", "'Earthrise' fotoğrafı", "Noel arifesi yayını"], en: ["First humans to orbit the Moon", "The 'Earthrise' photograph", "Christmas Eve broadcast"] }
    },
    {
      id: "apollo-9", name: "Apollo 9", serial: "AS-504", date: "1969-03-03", type: "crewed", outcome: "success",
      image: "assets/img/saturn-v/apollo9-docked.jpg",
      crew: [["mcdivitt", "CDR"], ["scott", "CMP"], ["schweickart", "LMP"]],
      craft: "Gumdrop / Spider",
      summary: { tr: "Ay Modülü'nün Dünya yörüngesinde ilk insanlı testi. Kenetlenme, ayrılma ve uzay yürüyüşü denendi.", en: "The first crewed test of the Lunar Module, in Earth orbit. Docking, undocking and a spacewalk were all rehearsed." },
      highlights: { tr: ["Ay Modülü'nün ilk insanlı uçuşu", "Apollo uzay giysisinin ilk testi"], en: ["First crewed flight of the Lunar Module", "First test of the Apollo spacesuit"] }
    },
    {
      id: "apollo-10", name: "Apollo 10", serial: "AS-505", date: "1969-05-18", type: "crewed", outcome: "success",
      image: "assets/img/saturn-v/apollo10-launch.jpg",
      crew: [["stafford", "CDR"], ["young", "CMP"], ["cernan", "LMP"]],
      craft: "Charlie Brown / Snoopy",
      summary: { tr: "Ay'a inişin kostümlü provası. Ay Modülü yüzeyin 15,6 km yakınına kadar alçaldı ama inmedi.", en: "The full dress rehearsal for a landing. The Lunar Module descended to 15.6 km above the surface but did not land." },
      highlights: { tr: ["İnsanların ulaştığı en yüksek hız: 39 897 km/sa", "Ay'a iniş prosedürlerinin son provası"], en: ["Fastest humans ever: 39,897 km/h", "Final rehearsal of landing procedures"] }
    },
    {
      id: "apollo-11", name: "Apollo 11", serial: "AS-506", date: "1969-07-16", type: "landing", outcome: "success", key: true,
      image: "assets/img/saturn-v/aldrin-moon.jpg",
      crew: [["armstrong", "CDR", true], ["collins", "CMP"], ["aldrin", "LMP", true]],
      craft: "Columbia / Eagle",
      site: { tr: "Sükûnet Denizi", en: "Sea of Tranquility" },
      summary: { tr: "20 Temmuz 1969'da Neil Armstrong ve Buzz Aldrin Ay'a ayak basan ilk insanlar oldu. Michael Collins yörüngede Columbia'da bekledi.", en: "On 20 July 1969 Neil Armstrong and Buzz Aldrin became the first humans to walk on the Moon while Michael Collins waited in orbit aboard Columbia." },
      highlights: { tr: ["İnsanlığın Ay'a ilk ayak basışı", "\"Bir insan için küçük, insanlık için dev bir adım.\"", "21,5 kg Ay örneği"], en: ["Humanity's first steps on the Moon", "\"One small step for [a] man, one giant leap for mankind.\"", "21.5 kg of lunar samples"] }
    },
    {
      id: "apollo-12", name: "Apollo 12", serial: "AS-507", date: "1969-11-14", type: "landing", outcome: "success",
      image: "assets/img/saturn-v/apollo12-lightning.jpg",
      crew: [["conrad", "CDR", true], ["gordon", "CMP"], ["bean", "LMP", true]],
      craft: "Yankee Clipper / Intrepid",
      site: { tr: "Fırtınalar Okyanusu", en: "Ocean of Storms" },
      summary: { tr: "Kalkıştan saniyeler sonra roket iki kez yıldırım çarpmasına uğradı; görev kurtarıldı ve Ay'a hassas iniş yapıldı — eski Surveyor 3 sondasının hemen yanına.", en: "Seconds after liftoff the rocket was struck twice by lightning; the mission was saved and made a pinpoint landing right next to the old Surveyor 3 probe." },
      highlights: { tr: ["Kalkışta iki yıldırım çarpması", "İlk hassas Ay inişi"], en: ["Two lightning strikes at launch", "First precision lunar landing"] }
    },
    {
      id: "apollo-13", name: "Apollo 13", serial: "AS-508", date: "1970-04-11", type: "crewed", outcome: "success", key: true,
      image: "assets/img/saturn-v/apollo13-launch.jpg",
      crew: [["lovell", "CDR"], ["swigert", "CMP"], ["haise", "LMP"]],
      craft: "Odyssey / Aquarius",
      summary: { tr: "Roket kusursuz çalıştı (S-II merkez motoru erken kapanmasına rağmen), ancak yolda Servis Modülü'ndeki oksijen tankı patladı. İniş iptal edildi; ekip Ay Modülü'nü cankurtaran olarak kullanıp güvenle döndü.", en: "The rocket did its job (despite an early S-II centre-engine shutdown), but an oxygen tank in the Service Module exploded en route. The landing was cancelled and the crew used the Lunar Module as a lifeboat to get home safely." },
      highlights: { tr: ["\"Houston, bir sorunumuz var.\"", "'Başarılı başarısızlık'", "İnsanların Dünya'dan en uzak noktası: 400 171 km"], en: ["\"Houston, we've had a problem.\"", "A 'successful failure'", "Farthest humans from Earth: 400,171 km"] }
    },
    {
      id: "apollo-14", name: "Apollo 14", serial: "AS-509", date: "1971-01-31", type: "landing", outcome: "success",
      image: "assets/img/saturn-v/apollo14-launch.jpg",
      crew: [["shepard", "CDR", true], ["roosa", "CMP"], ["mitchell", "LMP", true]],
      craft: "Kitty Hawk / Antares",
      site: { tr: "Fra Mauro", en: "Fra Mauro" },
      summary: { tr: "Apollo 13'ün hedefi olan Fra Mauro'ya iniş. Amerika'nın ilk astronotu Alan Shepard, Ay'da golf topuna vurdu.", en: "A landing at Fra Mauro, Apollo 13's original target. America's first astronaut, Alan Shepard, hit golf balls on the Moon." },
      highlights: { tr: ["Ay'da golf", "Yörüngeye 'Ay ağacı' tohumları"], en: ["Golf on the Moon", "'Moon tree' seeds flown in orbit"] }
    },
    {
      id: "apollo-15", name: "Apollo 15", serial: "AS-510", date: "1971-07-26", type: "landing", outcome: "success",
      image: "assets/img/saturn-v/apollo15-launch.jpg",
      crew: [["scott", "CDR", true], ["worden", "CMP"], ["irwin", "LMP", true]],
      craft: "Endeavour / Falcon",
      site: { tr: "Hadley–Apennine", en: "Hadley–Apennine" },
      summary: { tr: "İlk 'J' sınıfı bilimsel görev. Ay Gezgini (LRV) ilk kez kullanıldı ve ekip yüzeyde üç gün kaldı.", en: "The first 'J-class' science mission. The Lunar Roving Vehicle was used for the first time and the crew stayed three days on the surface." },
      highlights: { tr: ["İlk Ay Gezgini (LRV)", "'Genesis Kayası' bulundu"], en: ["First Lunar Roving Vehicle", "'Genesis Rock' discovered"] }
    },
    {
      id: "apollo-16", name: "Apollo 16", serial: "AS-511", date: "1972-04-16", type: "landing", outcome: "success",
      image: "assets/img/saturn-v/apollo16-young.jpg",
      crew: [["young", "CDR", true], ["mattingly", "CMP"], ["duke", "LMP", true]],
      craft: "Casper / Orion",
      site: { tr: "Descartes Yaylaları", en: "Descartes Highlands" },
      summary: { tr: "Ay'ın yüksek bölgelerine yapılan ilk iniş. John Young ikinci kez bir Saturn V ile Ay'a gitti.", en: "The first landing in the lunar highlands. John Young flew to the Moon on a Saturn V for the second time." },
      highlights: { tr: ["İlk yayla inişi", "Ay yüzeyinden ilk ultraviyole teleskop gözlemleri"], en: ["First highlands landing", "First ultraviolet telescope on the Moon"] }
    },
    {
      id: "apollo-17", name: "Apollo 17", serial: "AS-512", date: "1972-12-07", type: "landing", outcome: "success", key: true,
      image: "assets/img/saturn-v/apollo17-night.jpg",
      crew: [["cernan", "CDR", true], ["evans", "CMP"], ["schmitt", "LMP", true]],
      craft: "America / Challenger",
      site: { tr: "Taurus–Littrow", en: "Taurus–Littrow" },
      summary: { tr: "Saturn V'in tek gece fırlatması ve Apollo'nun son Ay görevi. Jeolog Harrison Schmitt Ay'a giden ilk bilim insanı oldu; Eugene Cernan Ay'da yürüyen son insan olarak kaldı.", en: "Saturn V's only night launch and Apollo's final lunar mission. Geologist Harrison Schmitt became the first scientist on the Moon; Eugene Cernan remains the last person to have walked there." },
      highlights: { tr: ["Tek gece fırlatması", "'Blue Marble' fotoğrafı", "Ay'daki son insanlar"], en: ["Only night launch", "'The Blue Marble' photograph", "Last humans on the Moon"] }
    },
    {
      id: "skylab-1", name: "Skylab 1", serial: "SA-513", date: "1973-05-14", type: "station", outcome: "success", key: true,
      image: "assets/img/saturn-v/skylab-launch.jpg",
      summary: { tr: "Saturn V'in son uçuşu. Üçüncü aşama yerine Skylab uzay istasyonunu taşıyan iki aşamalı versiyon kullanıldı. İstasyon, yükseliş sırasında meteor kalkanını kaybetti ama ilk ekip tarafından onarıldı.", en: "Saturn V's final flight. A two-stage version carried the Skylab space station in place of the third stage. The station lost its micrometeoroid shield during ascent but was repaired by its first crew." },
      highlights: { tr: ["ABD'nin ilk uzay istasyonu", "Saturn V'in son fırlatması", "77 tonluk tek parça yük"], en: ["America's first space station", "Saturn V's last launch", "A 77-tonne single payload"] }
    }
  ],

  gallery: [
    { src: "assets/img/saturn-v/apollo11-launch.jpg", caption: { tr: "Apollo 11 kalkışı, 16 Temmuz 1969", en: "Apollo 11 liftoff, 16 July 1969" }, credit: "NASA" },
    { src: "assets/img/saturn-v/apollo17-night.jpg", caption: { tr: "Apollo 17 — Saturn V'in tek gece fırlatması", en: "Apollo 17 — Saturn V's only night launch" }, credit: "NASA" },
    { src: "assets/img/saturn-v/stage-separation.jpg", caption: { tr: "Apollo 11: S-IC birinci aşamasının ayrılması (ALOTS kamerası)", en: "Apollo 11: S-IC first-stage separation (ALOTS camera)" }, credit: "NASA / USAF" },
    { src: "assets/img/saturn-v/von-braun-f1.jpg", caption: { tr: "Wernher von Braun, S-IC'nin beş F-1 motorunun önünde", en: "Wernher von Braun in front of the S-IC's five F-1 engines" }, credit: "NASA" },
    { src: "assets/img/saturn-v/aldrin-moon.jpg", caption: { tr: "Buzz Aldrin Ay yüzeyinde (Apollo 11)", en: "Buzz Aldrin on the lunar surface (Apollo 11)" }, credit: "NASA / Neil Armstrong" },
    { src: "assets/img/saturn-v/earthrise.jpg", caption: { tr: "'Earthrise' — Apollo 8, 24 Aralık 1968", en: "'Earthrise' — Apollo 8, 24 December 1968" }, credit: "NASA / William Anders" },
    { src: "assets/img/saturn-v/apollo11-crew.jpg", caption: { tr: "Apollo 11 ekibi: Armstrong, Collins, Aldrin", en: "The Apollo 11 crew: Armstrong, Collins, Aldrin" }, credit: "NASA" },
    { src: "assets/img/saturn-v/apollo8-liftoff.jpg", caption: { tr: "Apollo 8 kalkışı — ilk insanlı Saturn V", en: "Apollo 8 liftoff — the first crewed Saturn V" }, credit: "NASA" },
    { src: "assets/img/saturn-v/apollo12-lightning.jpg", caption: { tr: "Apollo 12 kalkışında yıldırım", en: "Lightning during the Apollo 12 launch" }, credit: "NASA" },
    { src: "assets/img/saturn-v/apollo6-launch.jpg", caption: { tr: "Apollo 6 — son insansız test uçuşu", en: "Apollo 6 — the last uncrewed test flight" }, credit: "NASA" },
    { src: "assets/img/saturn-v/cernan-flag.jpg", caption: { tr: "Eugene Cernan ve bayrak, Apollo 17", en: "Eugene Cernan with the flag, Apollo 17" }, credit: "NASA / Harrison Schmitt" },
    { src: "assets/img/saturn-v/skylab-launch.jpg", caption: { tr: "Skylab 1 — Saturn V'in son fırlatması", en: "Skylab 1 — the final Saturn V launch" }, credit: "NASA" },
    { src: "assets/img/saturn-v/jsc-display.jpg", caption: { tr: "Johnson Uzay Merkezi'nde sergilenen Saturn V", en: "Saturn V on display at Johnson Space Center" }, credit: "Jim Evans, CC BY-SA 4.0" }
  ],

  trivia: [
    { tr: "F-1 motorunun her biri, saniyede yaklaşık 2,6 ton yakıt ve oksijen tüketiyordu.", en: "Each F-1 engine consumed about 2.6 tonnes of propellant every second." },
    { tr: "Tam yakıtlı Saturn V'in ağırlığı yaklaşık 400 fil kadardı.", en: "A fully fuelled Saturn V weighed about as much as 400 elephants." },
    { tr: "Roket, Özgürlük Heykeli'nden (kaidesi dahil 93 m) yaklaşık 18 metre daha yüksekti.", en: "The rocket stood about 18 metres taller than the Statue of Liberty including its pedestal (93 m)." },
    { tr: "Bugün sergilenen üç Saturn V var: Houston, Huntsville ve Kennedy Uzay Merkezi.", en: "Three Saturn Vs are on display today: in Houston, Huntsville and at Kennedy Space Center." },
    { tr: "Hiçbir Saturn V uçuşunda mürettebat ya da faydalı yük kaybedilmedi.", en: "No Saturn V flight ever lost a crew or a payload." }
  ]
};

export default saturnV;
