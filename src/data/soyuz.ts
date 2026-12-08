/* Soyuz (Soyuz-FG / Soyuz-2.1a, insanlı Soyuz MS yapılandırması) — içerik verisi / content data.
   Rakamlar yaklaşıktır; kaynak: Roscosmos, RKTs Progress, NASA.
   Figures are approximate; sources: Roscosmos, RKTs Progress, NASA. */
import type { Rocket } from "./types";
import { soyuzComponents } from "./soyuz-components";

const IMG = "assets/img/soyuz/";
const GREY = "#d7dad3";

const soyuz: Rocket = {
  id: "soyuz",
  name: "Soyuz",
  country: "su",
  agency: "roscosmos",
  heroImage: IMG + "hero.jpg",
  heroPosition: "center 40%",
  tagline: {
    tr: "Yarım asrı aşkın süredir uçan, tarihte en çok fırlatılmış roket ailesi.",
    en: "Flying for more than half a century — the most-launched rocket family in history."
  },

  stats: [
    { key: "height",   value: 49.5, unit: "m",  decimals: 1, label: { tr: "Yükseklik (Soyuz-FG)", en: "Height (Soyuz-FG)" } },
    { key: "mass",     value: 305,  unit: "t",  label: { tr: "Kalkış kütlesi", en: "Liftoff mass" } },
    { key: "thrust",   value: 4.1,  unit: "MN", decimals: 1, label: { tr: "Kalkış itkisi", en: "Liftoff thrust" } },
    { key: "leo",      value: 7,    unit: "t",  label: { tr: "Alçak yörüngeye yük", en: "Payload to LEO" } },
    { key: "launches", value: 1100, unit: "+",  label: { tr: "Fırlatma (Soyuz ailesi, yaklaşık)", en: "Launches (Soyuz family, approx.)" } },
    { key: "since",    value: 1966, unit: "",   label: { tr: "İlk uçuş", en: "First flight" } }
  ],

  facts: [
    { k: { tr: "Görev", en: "Function" }, v: { tr: "Orta sınıf, insanlı ve insansız fırlatma aracı", en: "Medium-lift crewed and uncrewed launch vehicle" } },
    { k: { tr: "Ülke", en: "Country" }, v: { tr: "SSCB / Rusya", en: "USSR / Russia" } },
    { k: { tr: "Tasarım", en: "Design" }, v: { tr: "OKB-1 (Sergey Korolev); R-7 kıtalararası füzesinden türetildi", en: "OKB-1 (Sergei Korolev); derived from the R-7 ICBM" } },
    { k: { tr: "Üretici", en: "Manufacturer" }, v: { tr: "RKTs Progress, Samara", en: "RKTs Progress, Samara" } },
    { k: { tr: "Aşama sayısı", en: "Stages" }, v: { tr: "3 (birinci aşama: dört yan itici)", en: "3 (first stage: four strap-on boosters)" } },
    { k: { tr: "Genişlik", en: "Width" }, v: { tr: "10,3 m (yan iticilerle)", en: "10.3 m (across the boosters)" } },
    { k: { tr: "Hizmet yılları", en: "Service years" }, v: { tr: "1966 – günümüz", en: "1966 – present" } },
    { k: { tr: "Fırlatma yerleri", en: "Launch sites" }, v: { tr: "Baykonur, Pleseck, Vostoçnıy; 2011–2022 arası Kourou (Fransız Guyanası)", en: "Baikonur, Plesetsk, Vostochny; Kourou (French Guiana) 2011–2022" } },
    { k: { tr: "Önemli not", en: "Notable" }, v: { tr: "2011–2020 arasında ISS'e insan taşıyabilen tek araç", en: "The only way to fly people to the ISS from 2011 to 2020" } }
  ],

  overview: {
    tr: [
      "Soyuz, Sergey Korolev'in tasarım bürosu OKB-1'in R-7 kıtalararası füzesinden türetilen roket ailesidir. Sputnik'i ve Gagarin'i uzaya taşıyan R-7 ile aynı temel mimariyi paylaşır: merkezdeki çekirdek aşamanın çevresine konik dört yan itici bağlıdır ve kalkışta hepsi birlikte ateşlenir.",
      "İlk Soyuz 1966'da uçtu. Sonraki on yıllarda Soyuz-U, Soyuz-FG ve dijital kontrollü Soyuz-2 sürümleri geliştirildi. Aile bin defadan fazla fırlatılarak dünyada en çok uçan roket oldu. Uzay Mekiği 2011'de emekliye ayrıldıktan sonra, Crew Dragon'un 2020'deki ilk uçuşuna kadar ISS'e astronot taşıyabilen tek araçtı.",
      "Yan iticiler yakıtlarını bitirince ayrılır ve dışa doğru açılarak 'Korolev haçı' denen ünlü deseni çizer. İnsanlı uçuşlarda burundaki kaçış kulesi iki kez hayat kurtardı: 1983'te rampada çıkan yangında ve 2018'de Soyuz MS-10'da."
    ],
    en: [
      "Soyuz is a rocket family derived from the R-7 intercontinental missile designed by Sergei Korolev's OKB-1 bureau. It shares the basic layout of the R-7 that launched Sputnik and Gagarin: four conical strap-on boosters cluster around a central core, and all of them ignite together on the pad.",
      "The first Soyuz flew in 1966. Over the decades it evolved into the Soyuz-U, the Soyuz-FG and the digitally controlled Soyuz-2. The family has launched more than a thousand times, more than any other rocket. After the Space Shuttle retired in 2011 it was the only vehicle able to fly astronauts to the ISS until Crew Dragon's first flight in 2020.",
      "When the boosters run dry they peel away outwards in the famous pattern known as the 'Korolev cross'. On crewed flights the escape tower on the nose has saved lives twice: during a pad fire in 1983 and on Soyuz MS-10 in 2018."
    ]
  },

  vehicle: {
    totalHeight: 49.5,
    maxDiameter: 7.6,
    stages: [
      {
        id: "blok-bvgd",
        name: { tr: "Yan iticiler (Blok B, V, G, D)", en: "Strap-on boosters (Blocks B, V, G, D)" },
        short: { tr: "1. aşama · 4 itici", en: "Stage 1 · 4 boosters" },
        color: "#ff8a3d",
        side: { count: 4, offset: 2.45 },
        segments: [
          { shape: "cyl", h: 2.6, d: 2.68, color: GREY, bands: [[0, 0.35, "#4a4f45"]] },
          { shape: "cone", h: 14.8, d: 2.68, dTop: 1.1, color: GREY },
          { shape: "cone", h: 2.2, d: 1.1, dTop: 0.25, color: GREY }
        ],
        engines: { at: 0.6, xs: [-0.55, 0.55], bell: 0.75, length: 1.5, count: 4 },
        summary: {
          tr: "Dört konik yan itici, her biri dört yanma odalı bir RD-107A motoru ve iki küçük yönlendirme motoru taşır. Yaklaşık 2 dakika sonra ayrılıp dışa doğru açılırlar: bu, yerden bile görülebilen 'Korolev haçı'dır.",
          en: "Four conical boosters, each with a four-chamber RD-107A engine and two small steering verniers. After about two minutes they separate and peel outwards — the 'Korolev cross', visible even from the ground."
        },
        specs: [
          ["maker", "RKTs Progress"],
          ["length", "19,6 m", "19.6 m"],
          ["diameter", "2,68 m (her biri)", "2.68 m (each)"],
          ["engines", "4 × RD-107A (her biri 4 yanma odası + 2 vernier)", "4 × RD-107A (4 chambers + 2 verniers each)"],
          ["propellant", "Kerosen / sıvı oksijen", "Kerosene / liquid oxygen"],
          ["thrust", "≈ 4 × 1 020 kN (deniz seviyesi)", "≈ 4 × 1,020 kN (sea level)"],
          ["burn", "≈ 118 s", "≈ 118 s"]
        ]
      },
      {
        id: "blok-a",
        name: { tr: "Çekirdek aşama (Blok A)", en: "Core stage (Block A)" },
        short: { tr: "2. aşama", en: "Stage 2" },
        color: "#ffd166",
        segments: [
          { shape: "cyl", h: 2.6, d: 2.05, color: GREY, bands: [[0, 0.35, "#4a4f45"]] },
          { shape: "cyl", h: 15.4, d: 2.05, dTop: 2.95, color: GREY },
          { shape: "cyl", h: 7.2, d: 2.95, color: GREY },
          { shape: "cyl", h: 1.9, d: 2.95, dTop: 2.66, color: GREY },
          { shape: "cyl", h: 1.4, d: 2.66, decor: "lattice" }
        ],
        engines: { at: 0.6, xs: [-0.55, 0.55], bell: 0.75, length: 1.5, count: 4 },
        summary: {
          tr: "Kalkışta yan iticilerle birlikte ateşlenir ve onlar ayrıldıktan sonra yaklaşık 2,5 dakika daha yanar. Tepesindeki açık kafes yapı, üçüncü aşamanın motorunun ayrılmadan önce ateşlenmesine ('sıcak ayrılma') izin verir.",
          en: "It ignites on the pad together with the boosters and keeps burning for about 2.5 minutes after they leave. The open truss on top lets the third stage light its engine before separation ('hot staging')."
        },
        specs: [
          ["maker", "RKTs Progress"],
          ["length", "27,1 m (+ kafes)", "27.1 m (+ truss)"],
          ["diameter", "2,95 m (en geniş)", "2.95 m (max)"],
          ["engines", "1 × RD-108A (4 yanma odası + 4 vernier)", "1 × RD-108A (4 chambers + 4 verniers)"],
          ["propellant", "Kerosen / sıvı oksijen", "Kerosene / liquid oxygen"],
          ["thrust", "≈ 990 kN (vakum)", "≈ 990 kN (vacuum)"],
          ["burn", "≈ 286 s", "≈ 286 s"]
        ]
      },
      {
        id: "blok-i",
        name: { tr: "Üçüncü aşama (Blok I)", en: "Third stage (Block I)" },
        short: { tr: "3. aşama", en: "Stage 3" },
        color: "#7bdff2",
        segments: [
          { shape: "cyl", h: 1.5, d: 2.66, color: GREY, part: "blok-i-aft" },
          { shape: "cyl", h: 5.2, d: 2.66, color: GREY }
        ],
        engines: { at: 0.2, xs: [-0.45, 0.45], bell: 0.55, length: 1.3, count: 4 },
        summary: {
          tr: "Uzay aracını yörüngeye bırakan son aşama. Motoru kafes içinde ateşlendikten sonra çekirdek ayrılır; birkaç saniye sonra aşamanın arka kılıfı üç parça halinde atılır.",
          en: "The final stage that places the spacecraft in orbit. Its engine lights inside the truss, the core then separates, and a few seconds later the stage's aft skirt is shed in three pieces."
        },
        specs: [
          ["maker", "RKTs Progress"],
          ["length", "6,7 m", "6.7 m"],
          ["diameter", "2,66 m", "2.66 m"],
          ["engines", "1 × RD-0110 (FG) / RD-0124 (Soyuz-2.1b)", "1 × RD-0110 (FG) / RD-0124 (Soyuz-2.1b)"],
          ["propellant", "Kerosen / sıvı oksijen", "Kerosene / liquid oxygen"],
          ["thrust", "≈ 298 kN (vakum)", "≈ 298 kN (vacuum)"],
          ["burn", "≈ 240 s", "≈ 240 s"]
        ]
      },
      {
        id: "soyuz-ms",
        name: { tr: "Soyuz MS uzay aracı", en: "Soyuz MS spacecraft" },
        short: { tr: "Faydalı yük", en: "Payload" },
        color: "#a0e7a0",
        segments: [
          { shape: "cyl", h: 2.3, d: 2.2, color: "#c8cdbf" },
          { shape: "cyl", h: 2.1, d: 2.17, dTop: 1.3, color: "#9a8f74" },
          { shape: "cyl", h: 0.6, d: 1.4, dTop: 2.2, color: "#c8cdbf" },
          { shape: "cyl", h: 1.2, d: 2.2, color: "#c8cdbf" },
          { shape: "cone", h: 0.7, d: 2.2, dTop: 1.0, color: "#c8cdbf" }
        ],
        summary: {
          tr: "Üç bölümden oluşur: motor ve güneş panellerini taşıyan servis modülü, mürettebatın kalkış ve dönüşte oturduğu çan biçimli iniş modülü ve kenetlenme sistemini taşıyan küresel yörünge modülü. Kalkışta burun kaportasının içinde saklıdır.",
          en: "It has three parts: the service module with the engine and solar panels, the bell-shaped descent module where the crew sits for launch and landing, and the spherical orbital module with the docking system. It rides inside the nose fairing at launch."
        },
        specs: [
          ["maker", "RKK Energia"],
          ["length", "≈ 7,5 m", "≈ 7.5 m"],
          ["diameter", "2,72 m (en geniş)", "2.72 m (max)"],
          ["crew", "3", "3"],
          ["mass", "≈ 7,1 t", "≈ 7.1 t"],
          ["role", "ISS'e mürettebat taşıma, cankurtaran olarak istasyonda bekleme", "Ferrying crews to the ISS and standing by as their lifeboat"]
        ]
      },
      {
        id: "soyuz-fairing",
        name: { tr: "Burun kaportası ve kaçış kulesi (SAS)", en: "Fairing and escape tower (SAS)" },
        short: { tr: "Güvenlik", en: "Safety" },
        color: "#ff6b6b",
        side: { count: 1, offset: 0, base: 35.2 },
        shroud: true,
        segments: [
          { shape: "cyl", h: 1.2, d: 2.66, dTop: 3.0, color: "#f1f2ee", decor: "grid-fins" },
          { shape: "cyl", h: 5.0, d: 3.0, color: "#f1f2ee" },
          { shape: "cone", h: 2.6, d: 3.0, dTop: 1.25, color: "#f1f2ee" },
          { shape: "cyl", h: 0.4, d: 1.25, dTop: 1.0, color: "#f1f2ee" },
          { shape: "tower", h: 6.0, d: 0.9, part: "sas", decor: "sas" }
        ],
        summary: {
          tr: "Kaporta, atmosferden geçerken uzay aracını korur. Tepedeki katı yakıtlı kaçış kulesi (SAS), bir arıza olursa kaportanın üst kısmını mürettebatın oturduğu modülle birlikte roketten koparır. Kule ~2 dakikada, kaporta ~2,5 dakikada atılır.",
          en: "The fairing protects the spacecraft through the atmosphere. In an emergency the solid-fuel escape tower (SAS) on top pulls the upper fairing — with the crew's module inside — away from the rocket. The tower goes at about 2 minutes, the fairing at about 2.5."
        },
        specs: [
          ["maker", "RKK Energia"],
          ["length", "≈ 15 m (kule dahil)", "≈ 15 m (incl. tower)"],
          ["diameter", "3,0 m", "3.0 m"],
          ["role", "Aerodinamik koruma ve kalkışta mürettebat kurtarma", "Aerodynamic protection and crew rescue during ascent"]
        ]
      }
    ],
    flightTitle: { tr: "Uçuş Profili — Soyuz MS, ISS'e", en: "Flight Profile — Soyuz MS to the ISS" },
    flight: [
      { t: "T+0:00",  alt: 0,   vel: 0,    active: ["blok-bvgd", "blok-a"], title: { tr: "Kalkış", en: "Liftoff" }, text: { tr: "Dört yan itici ve çekirdek aşama — toplam 20 ana yanma odası — birlikte yanar. Destek kolları geriye açılır.", en: "Four boosters and the core — twenty main chambers in all — fire together. The support arms swing back." } },
      { t: "T+1:10",  alt: 11,  vel: 0.45, active: ["blok-bvgd", "blok-a"], title: { tr: "Maksimum dinamik basınç", en: "Max Q" }, text: { tr: "Aerodinamik yükün en yüksek olduğu an.", en: "Peak aerodynamic stress." } },
      { t: "T+1:54",  alt: 40,  vel: 1.4,  active: ["blok-bvgd", "blok-a"], drop: ["sas"], title: { tr: "Kaçış kulesi atılır", en: "Escape tower jettison" }, text: { tr: "Artık gerekmeyen kaçış kulesi ayrılır.", en: "The escape tower is no longer needed and is jettisoned." } },
      { t: "T+1:58",  alt: 45,  vel: 1.6,  active: "blok-a", drop: ["blok-bvgd"], title: { tr: "Yan iticilerin ayrılması", en: "Booster separation" }, text: { tr: "Dört yan itici dışa doğru açılarak ayrılır: 'Korolev haçı'.", en: "The four boosters peel away outwards — the 'Korolev cross'." } },
      { t: "T+2:38",  alt: 80,  vel: 2.0,  active: "blok-a", drop: ["soyuz-fairing"], title: { tr: "Kaporta atılır", en: "Fairing jettison" }, text: { tr: "Kaporta iki yarıya ayrılır ve uzay aracı açığa çıkar.", en: "The fairing splits in two and the spacecraft is exposed." } },
      { t: "T+4:47",  alt: 170, vel: 3.9,  active: "blok-i", drop: ["blok-a", "blok-i-aft"], title: { tr: "Çekirdek ayrılır, 3. aşama yanar", en: "Core separation, stage 3 burn" }, text: { tr: "Üçüncü aşama kafes içinde ateşlenir, çekirdek ayrılır; ardından arka kılıf atılır.", en: "The third stage lights inside the truss, the core separates, then the aft skirt is shed." } },
      { t: "T+8:48",  alt: 200, vel: 7.5,  active: null, drop: ["blok-i"], title: { tr: "Yörünge ve ayrılma", en: "Orbit and separation" }, text: { tr: "Üçüncü aşama kapanır, Soyuz ayrılır; güneş panelleri ve antenler açılır.", en: "The third stage shuts down and Soyuz separates; solar panels and antennas unfold." } },
      { t: "T+3:03:00", alt: 420, vel: 7.7, active: null, title: { tr: "ISS'e kenetlenme", en: "Docking with the ISS" }, text: { tr: "Hızlı yaklaşma profiliyle yalnızca iki turda — yaklaşık üç saatte — istasyona kenetlenir.", en: "Using a fast-track profile it docks with the station after just two orbits — about three hours." } }
    ]
  },

  components: soyuzComponents,
  featuredMission: "soyuz-ms-10",
  launchCount: { value: 1100, note: { tr: "1 100'ü aşkın", en: "more than 1,100" } },

  people: {
    komarov: "Vladimir Komarov",
    leonov: "Alexei Leonov", kubasov: "Valeri Kubasov",
    gidzenko: "Yuri Gidzenko", krikalev: "Sergei Krikalev", shepherd: "William Shepherd",
    musabayev: "Talgat Musabayev", baturin: "Yuri Baturin", tito: "Dennis Tito",
    tyurin: "Mikhail Tyurin", lopezalegria: "Michael López-Alegría", ansari: "Anousheh Ansari",
    ovchinin: "Aleksey Ovchinin", hague: "Nick Hague",
    prokopyev: "Sergey Prokopyev", petelin: "Dmitri Petelin", rubio: "Frank Rubio",
    kononenko: "Oleg Kononenko", chub: "Nikolai Chub", ohara: "Loral O'Hara"
  },

  missions: [
    {
      id: "soyuz-1", name: "Soyuz 1", short: "S1", date: "1967-04-23", type: "crewed", outcome: "failure",
      image: IMG + "soyuz1.jpg", imageCredit: "Stillko, CC BY 4.0 (sergilenen Soyuz aracı)",
      crew: [["komarov", "CDR"]],
      summary: { tr: "Soyuz uzay aracının ilk insanlı uçuşu. Roket kusursuz çalıştı ama araçta birçok arıza çıktı; dönüşte ana paraşüt açılmadı ve Vladimir Komarov hayatını kaybetti.", en: "The first crewed flight of the Soyuz spacecraft. The rocket worked perfectly, but the spacecraft suffered many faults; on return the main parachute failed and Vladimir Komarov was killed." },
      highlights: { tr: ["Uzay uçuşunda hayatını kaybeden ilk insan", "Program 18 ay durdu ve araç yeniden tasarlandı"], en: ["First person to die during a spaceflight", "The programme paused for 18 months to redesign the craft"] }
    },
    {
      id: "soyuz-19", name: "Soyuz 19 (Apollo–Soyuz)", short: "ASTP", date: "1975-07-15", type: "crewed", outcome: "success", key: true,
      image: IMG + "astp-soyuz19.jpg",
      crew: [["leonov", "CDR"], ["kubasov", "FE"]],
      summary: { tr: "Soğuk Savaş'ın ortasında Sovyet ve Amerikan uzay araçları yörüngede kenetlendi. Leonov ve Stafford'un el sıkışması uzayda işbirliği çağının başlangıcı sayılır.", en: "In the middle of the Cold War, a Soviet and an American spacecraft docked in orbit. Leonov and Stafford's handshake is seen as the start of the era of cooperation in space." },
      highlights: { tr: ["İlk uluslararası insanlı uzay görevi", "Uzayda Sovyet–Amerikan el sıkışması", "Ortak kenetlenme adaptörü"], en: ["First international crewed mission", "A Soviet–American handshake in space", "A purpose-built docking adapter"] }
    },
    {
      id: "soyuz-tm-31", name: "Soyuz TM-31 (Expedition 1)", short: "TM31", date: "2000-10-31", type: "crewed", outcome: "success", key: true,
      image: IMG + "tm31-launch.jpg",
      crew: [["gidzenko", "CDR"], ["krikalev", "FE"], ["shepherd", "FE"]],
      craft: "Uran",
      summary: { tr: "Uluslararası Uzay İstasyonu'nun ilk kalıcı mürettebatını taşıdı. 2 Kasım 2000'den beri istasyonda kesintisiz olarak insan yaşıyor.", en: "Carried the first resident crew to the International Space Station. People have lived aboard without a break since 2 November 2000." },
      highlights: { tr: ["ISS'in ilk mürettebatı", "Kesintisiz insan varlığının başlangıcı", "Gagarin'in kalktığı rampadan fırlatıldı"], en: ["First ISS crew", "Start of continuous human presence", "Launched from Gagarin's pad"] }
    },
    {
      id: "soyuz-tm-32", name: "Soyuz TM-32", short: "TM32", date: "2001-04-28", type: "crewed", outcome: "success",
      image: IMG + "tm32-crew.jpg",
      crew: [["musabayev", "CDR"], ["baturin", "FE"], ["tito", "SFP"]],
      summary: { tr: "Amerikalı iş insanı Dennis Tito, uzaya bilet parasını kendisi ödeyen ilk kişi oldu ve ISS'te yaklaşık bir hafta geçirdi.", en: "American businessman Dennis Tito became the first person to pay his own way to space and spent about a week on the ISS." },
      highlights: { tr: ["İlk uzay turisti", "ISS'e ilk 'taksi' uçuşu"], en: ["First space tourist", "First ISS 'taxi' flight"] }
    },
    {
      id: "soyuz-tma-9", name: "Soyuz TMA-9", short: "TMA9", date: "2006-09-18", type: "crewed", outcome: "success",
      image: IMG + "tma9-launch.jpg",
      crew: [["tyurin", "CDR"], ["lopezalegria", "FE"], ["ansari", "SFP"]],
      summary: { tr: "İranlı-Amerikalı mühendis Anousheh Ansari, uzaya giden ilk kadın özel ziyaretçi ve ilk İran asıllı kişi oldu.", en: "Iranian-American engineer Anousheh Ansari became the first female private space traveller and the first person of Iranian descent in space." },
      highlights: { tr: ["İlk kadın uzay turisti", "Michael López-Alegría, 2024'te Falcon 9 ile Ax-3'e de komuta etti"], en: ["First female space tourist", "Michael López-Alegría later commanded Ax-3 on Falcon 9 (2024)"] }
    },
    {
      id: "soyuz-ms-10", name: "Soyuz MS-10", short: "MS10", date: "2018-10-11", type: "crewed", outcome: "failure", key: true,
      image: IMG + "ms10-from-iss.jpg", imageCredit: "Alexander Gerst / ESA, CC BY-SA 2.0",
      crew: [["ovchinin", "CDR"], ["hague", "FE"]],
      summary: { tr: "Yan iticiler ayrılırken bir tanesi çekirdeğe çarptı. Kaçış sistemi otomatik olarak devreye girdi ve iniş modülü balistik bir yörüngeyle güvenle Kazakistan'a indi. Mürettebat yalnızca birkaç ay sonra yeniden uçtu.", en: "During booster separation one booster struck the core. The abort system triggered automatically and the descent module landed safely in Kazakhstan on a ballistic path. The crew flew again just months later." },
      highlights: { tr: ["Uçuş sırasında başarılı acil kurtarma", "Sebep: montajda bükülen bir sensör pimi", "Ovchinin ve Hague Mart 2019'da tekrar uçtu"], en: ["A successful in-flight crew abort", "Cause: a sensor pin bent during assembly", "Ovchinin and Hague flew again in March 2019"] }
    },
    {
      id: "soyuz-ms-22", name: "Soyuz MS-22", short: "MS22", date: "2022-09-21", type: "crewed", outcome: "success",
      image: IMG + "ms22-launch.jpg",
      crew: [["prokopyev", "CDR"], ["petelin", "FE"], ["rubio", "FE"]],
      summary: { tr: "ISS'e kenetliyken aracın soğutma devresi bir mikrometeoritle delindi. Mürettebat boş gönderilen Soyuz MS-23 ile döndü; Frank Rubio 371 günle bir Amerikalının en uzun tek uzay uçuşu rekorunu kırdı.", en: "While docked to the ISS, the craft's coolant loop was punctured by a micrometeoroid. The crew came home on the uncrewed replacement Soyuz MS-23; Frank Rubio set a US record of 371 days for a single spaceflight." },
      highlights: { tr: ["Soğutma sızıntısı", "Yedek araçla dönüş", "371 günlük ABD rekoru"], en: ["Coolant leak", "Return aboard a replacement craft", "A 371-day US record"] }
    },
    {
      id: "soyuz-ms-24", name: "Soyuz MS-24", short: "MS24", date: "2023-09-15", type: "crewed", outcome: "success",
      image: IMG + "hero.jpg",
      crew: [["kononenko", "CDR"], ["chub", "FE"], ["ohara", "FE"]],
      summary: { tr: "Oleg Kononenko bu görev sırasında uzayda toplam 1 000 günü geçen ilk insan oldu. Kononenko ve Chub istasyonda bir yıl kaldı.", en: "During this mission Oleg Kononenko became the first person to spend more than 1,000 cumulative days in space. He and Chub stayed aboard for a full year." },
      highlights: { tr: ["Uzayda 1 000+ gün geçiren ilk insan", "ISS'te bir yıl"], en: ["First person to log 1,000+ days in space", "A year aboard the ISS"] }
    }
  ],

  gallery: [
    { src: IMG + "hero.jpg", caption: { tr: "Soyuz MS-24 kalkışı, Baykonur, Eylül 2023", en: "Soyuz MS-24 launch, Baikonur, September 2023" }, credit: "NASA / Bill Ingalls" },
    { src: IMG + "rollout.jpg", caption: { tr: "Roket, gelenek gereği yatay olarak trenle rampaya taşınır", en: "By tradition the rocket rolls out horizontally by train" }, credit: "NASA" },
    { src: IMG + "exp1-aft.jpg", caption: { tr: "Arkadan görünüş: 4 yan itici ve çekirdeğin 20 ana yanma odası", en: "Seen from behind: four boosters and the core's 20 main chambers" }, credit: "NASA" },
    { src: IMG + "pad.jpg", caption: { tr: "Rampada: destek kolları roketi askıda tutar", en: "On the pad: the support arms hold the rocket up" }, credit: "NASA / Bill Ingalls" },
    { src: IMG + "tma9-launch.jpg", caption: { tr: "Soyuz TMA-9 kalkışı, 2006", en: "Soyuz TMA-9 launch, 2006" }, credit: "NASA / Bill Ingalls" },
    { src: IMG + "astp-soyuz19.jpg", caption: { tr: "Apollo'dan görülen Soyuz 19, 1975", en: "Soyuz 19 seen from Apollo, 1975" }, credit: "NASA" },
    { src: IMG + "landing.jpg", caption: { tr: "Soyuz TMA-14M, Kazakistan bozkırına inerken", en: "Soyuz TMA-14M descending over the Kazakh steppe" }, credit: "NASA / Bill Ingalls" },
    { src: IMG + "ms10-from-iss.jpg", caption: { tr: "ISS'ten görülen Soyuz MS-10 fırlatması", en: "The Soyuz MS-10 launch seen from the ISS" }, credit: "Alexander Gerst / ESA, CC BY-SA 2.0" }
  ],

  trivia: [
    { tr: "Kozmonotlar rampaya giderken otobüsün arka sağ tekerleğine işerler — Gagarin'den kalma bir gelenek.", en: "On the way to the pad, cosmonauts relieve themselves on the bus's rear right wheel — a tradition dating back to Gagarin." },
    { tr: "Roket rampada dikilmez, ağırlığıyla aşağı sarkar: destek kolları onu yan iticilerin omzundan tutar ve kalkışta geriye açılır.", en: "The rocket doesn't stand on the pad — it hangs: the support arms hold it by the boosters' shoulders and swing back at liftoff." },
    { tr: "Ateşleme kibrit benzeri, tahta çubuklu ateşleyicilerle başlatılır; ateşleyiciler her yanma odasına aşağıdan yerleştirilir.", en: "Ignition uses match-like pyrotechnic igniters on wooden sticks, inserted into each chamber from below." },
    { tr: "Baykonur'daki 'Gagarin'in Rampası' (Site 1) 1961'den 2019'a kadar insanlı fırlatmalarda kullanıldı.", en: "'Gagarin's Start' (Site 1) at Baikonur was used for crewed launches from 1961 to 2019." },
    { tr: "İniş modülü yere yaklaşık 1 m yükseklikte küçük yumuşak iniş roketleri ateşleyerek yavaşlar.", en: "About 1 m above the ground the descent module fires small soft-landing rockets to cushion the touchdown." }
  ]
};

export default soyuz;
