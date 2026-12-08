/* Ariane 5 (ECA, James Webb yapılandırması) — içerik verisi / content data.
   Rakamlar yaklaşıktır; kaynak: ESA, Arianespace, CNES.
   Figures are approximate; sources: ESA, Arianespace, CNES. */
import type { Rocket } from "./types";
import { ariane5Components } from "./ariane-5-components";

const IMG = "assets/img/ariane-5/";
const WHITE = "#eef0f3";

const ariane5: Rocket = {
  id: "ariane-5",
  name: "Ariane 5",
  country: "eu",
  agency: "esa",
  heroImage: IMG + "hero.jpg",
  heroPosition: "center 35%",
  tagline: {
    tr: "Avrupa'nın ağır yük roketi: James Webb Uzay Teleskobu'nu ve Rosetta'yı uzaya taşıdı.",
    en: "Europe's heavy-lift workhorse — it launched the James Webb Space Telescope and Rosetta."
  },

  stats: [
    { key: "height",   value: 54,   unit: "m",  label: { tr: "Yükseklik (uzun kaporta ile)", en: "Height (long fairing)" } },
    { key: "mass",     value: 780,  unit: "t",  label: { tr: "Kalkış kütlesi", en: "Liftoff mass" } },
    { key: "thrust",   value: 13,   unit: "MN", label: { tr: "Kalkış itkisi (≈)", en: "Liftoff thrust (≈)" } },
    { key: "gto",      value: 10.5, unit: "t",  decimals: 1, label: { tr: "Yerdurağan transfer yörüngesine yük", en: "Payload to GTO" } },
    { key: "leo",      value: 20,   unit: "t",  label: { tr: "Alçak yörüngeye yük (ES)", en: "Payload to LEO (ES)" } },
    { key: "launches", value: 117,  unit: "",   label: { tr: "Fırlatma", en: "Launches" } }
  ],

  facts: [
    { k: { tr: "Görev", en: "Function" }, v: { tr: "Ağır sınıf, tek kullanımlık fırlatma aracı", en: "Expendable heavy-lift launch vehicle" } },
    { k: { tr: "Ülke", en: "Country" }, v: { tr: "Avrupa (ESA üyeleri)", en: "Europe (ESA member states)" } },
    { k: { tr: "Geliştiren", en: "Developed by" }, v: { tr: "ESA ve CNES", en: "ESA and CNES" } },
    { k: { tr: "Üretici", en: "Manufacturer" }, v: { tr: "Airbus Safran Launchers / ArianeGroup", en: "Airbus Safran Launchers / ArianeGroup" } },
    { k: { tr: "İşletmeci", en: "Operator" }, v: { tr: "Arianespace", en: "Arianespace" } },
    { k: { tr: "Aşama sayısı", en: "Stages" }, v: { tr: "2 + iki katı yakıtlı yan itici", en: "2 + two solid boosters" } },
    { k: { tr: "Çap", en: "Diameter" }, v: { tr: "5,4 m (çekirdek)", en: "5.4 m (core)" } },
    { k: { tr: "Hizmet yılları", en: "Service years" }, v: { tr: "1996 – 2023", en: "1996 – 2023" } },
    { k: { tr: "Fırlatma yeri", en: "Launch site" }, v: { tr: "Guyana Uzay Merkezi ELA-3, Kourou (Fransız Guyanası)", en: "Guiana Space Centre ELA-3, Kourou (French Guiana)" } },
    { k: { tr: "Sonuç", en: "Record" }, v: { tr: "117 fırlatma: 112 başarılı, 2 başarısız, 3 kısmi başarısız", en: "117 launches: 112 successes, 2 failures, 3 partial failures" } }
  ],

  overview: {
    tr: [
      "Ariane 5, Avrupa Uzay Ajansı (ESA) ve Fransız uzay ajansı CNES tarafından geliştirilen, Arianespace'in işlettiği ağır yük roketidir. Ekvatora çok yakın olan Fransız Guyanası'ndaki Kourou'dan fırlatılır; bu konum, Dünya'nın dönüşünden ekstra hız kazandırır.",
      "Roketin kalbi, sıvı hidrojen ve sıvı oksijen yakan Vulcain motorlu çekirdek aşamadır (EPC). Kalkış itkisinin büyük kısmını ise iki dev katı yakıtlı yan itici (EAP) sağlar. Tipik bir uçuşta aynı anda iki iletişim uydusu taşıyabilirdi.",
      "1996'daki ilk uçuşu bir yazılım hatası yüzünden 37. saniyede patlamayla sona erdi. Sonrasında dünyanın en güvenilir ağır roketlerinden biri haline geldi; Rosetta, Herschel, BepiColombo, JUICE ve James Webb Uzay Teleskobu'nu fırlattı. Son uçuşunu Temmuz 2023'te yaptı ve yerini Ariane 6'ya bıraktı."
    ],
    en: [
      "Ariane 5 is a heavy-lift rocket developed by the European Space Agency (ESA) and the French space agency CNES and operated by Arianespace. It flies from Kourou in French Guiana, close to the equator, where Earth's rotation gives an extra boost.",
      "At its heart is the cryogenic core stage (EPC) with a Vulcain engine burning liquid hydrogen and liquid oxygen, while two huge solid rocket boosters (EAP) provide most of the thrust at liftoff. A typical flight carried two communications satellites at once.",
      "Its first flight in 1996 ended in an explosion after 37 seconds because of a software error. It went on to become one of the most reliable heavy rockets in the world, launching Rosetta, Herschel, BepiColombo, JUICE and the James Webb Space Telescope. It flew for the last time in July 2023 and handed over to Ariane 6."
    ]
  },

  vehicle: {
    totalHeight: 54,
    maxDiameter: 12,
    stages: [
      {
        id: "eap",
        name: { tr: "Katı yakıtlı yan iticiler (EAP)", en: "Solid boosters (EAP)" },
        short: { tr: "Kalkış iticileri", en: "Liftoff boosters" },
        color: "#ff8a3d",
        side: { count: 2, offset: 4.45 },
        segments: [
          { shape: "cyl", h: 1.8, d: 3.05, color: WHITE, bands: [[0, 0.45, "#3b3f47"]] },
          { shape: "cyl", h: 24.4, d: 3.05, color: WHITE, bands: [[8.0, 8.25, "#c4c8cf"], [16.2, 16.45, "#c4c8cf"]] },
          { shape: "cone", h: 3.4, d: 3.05, dTop: 0.7, color: WHITE }
        ],
        engines: { at: 0.7, xs: [0], bell: 2.6, length: 2.9 },
        summary: {
          tr: "Her biri yaklaşık 240 ton katı yakıt taşıyan iki dev itici, kalkış itkisinin ~%90'ını sağlar. Yakıt üç bölüm halinde dökülür; yaklaşık 2 dakika 20 saniye yanar ve paraşütsüz olarak okyanusa düşer.",
          en: "Each of the two giant boosters holds about 240 tonnes of solid propellant and together they provide about 90% of liftoff thrust. The propellant is cast in three segments; they burn for about 2 min 20 s and fall into the ocean."
        },
        specs: [
          ["maker", "Europropulsion (Avio / Safran)"],
          ["length", "31,6 m", "31.6 m"],
          ["diameter", "3,05 m", "3.05 m"],
          ["propellant", "Katı yakıt (HTPB, amonyum perklorat, alüminyum)", "Solid (HTPB, ammonium perchlorate, aluminium)"],
          ["thrust", "≈ 2 × 7 000 kN (en yüksek)", "≈ 2 × 7,000 kN (peak)"],
          ["burn", "≈ 140 s", "≈ 140 s"],
          ["mass", "≈ 277 t dolu (her biri)", "≈ 277 t fuelled (each)"]
        ]
      },
      {
        id: "epc",
        name: { tr: "Kriyojenik ana aşama (EPC)", en: "Cryogenic main stage (EPC)" },
        short: { tr: "Çekirdek aşama", en: "Core stage" },
        color: "#ffd166",
        segments: [ { shape: "cyl", h: 30.5, d: 5.4, color: WHITE, bands: [[0, 0.6, "#3b3f47"], [10.2, 10.4, "#c4c8cf"]] } ],
        engines: { at: 0.5, xs: [0], bell: 2.1, length: 3.2 },
        summary: {
          tr: "Tek bir Vulcain 2 motoru, kalkıştan yaklaşık 7 saniye önce ateşlenir; ancak düzgün çalıştığı doğrulandıktan sonra yan iticiler yakılır. Çekirdek yaklaşık 9 dakika yanar ve yaklaşık 170 ton sıvı hidrojen/oksijen taşır.",
          en: "A single Vulcain 2 engine ignites about seven seconds before liftoff; the boosters are lit only once it is confirmed healthy. The core burns for about nine minutes and carries about 170 tonnes of liquid hydrogen and oxygen."
        },
        specs: [
          ["maker", "ArianeGroup"],
          ["length", "30,5 m", "30.5 m"],
          ["diameter", "5,4 m", "5.4 m"],
          ["engines", "1 × Vulcain 2", "1 × Vulcain 2"],
          ["propellant", "Sıvı hidrojen / sıvı oksijen", "Liquid hydrogen / liquid oxygen"],
          ["thrust", "≈ 1 360 kN (vakum)", "≈ 1,360 kN (vacuum)"],
          ["burn", "≈ 540 s", "≈ 540 s"]
        ]
      },
      {
        id: "esc-a",
        name: { tr: "Üst aşama (ESC-A) ve VEB", en: "Upper stage (ESC-A) and VEB" },
        short: { tr: "2. aşama", en: "Stage 2" },
        color: "#7bdff2",
        segments: [
          { shape: "cyl", h: 4.7, d: 5.4, color: "#e6e8ec" },
          { shape: "cyl", h: 1.2, d: 5.4, color: "#c9ced6", bands: [[0.5, 0.7, "#3b3f47"]] }
        ],
        engines: { at: 1.6, xs: [0], bell: 1.0, length: 2.0 },
        summary: {
          tr: "Ariane 4'ten miras HM7B motorlu kriyojenik üst aşama. Üstündeki donanım bölmesi (VEB) roketin 'beynidir': uçuş bilgisayarları ve yönlendirme sistemi buradadır.",
          en: "A cryogenic upper stage with an HM7B engine inherited from Ariane 4. The equipment bay (VEB) above it is the rocket's 'brain', housing the flight computers and guidance system."
        },
        specs: [
          ["maker", "ArianeGroup"],
          ["length", "≈ 4,7 m (+ 1,2 m VEB)", "≈ 4.7 m (+ 1.2 m VEB)"],
          ["diameter", "5,4 m", "5.4 m"],
          ["engines", "1 × HM7B", "1 × HM7B"],
          ["propellant", "Sıvı hidrojen / sıvı oksijen", "Liquid hydrogen / liquid oxygen"],
          ["thrust", "≈ 67 kN (vakum)", "≈ 67 kN (vacuum)"],
          ["burn", "≈ 945 s", "≈ 945 s"]
        ]
      },
      {
        id: "jwst",
        name: { tr: "James Webb Uzay Teleskobu", en: "James Webb Space Telescope" },
        short: { tr: "Faydalı yük", en: "Payload" },
        color: "#a0e7a0",
        segments: [
          { shape: "cyl", h: 1.0, d: 3.9, dTop: 3.0, color: "#a5a9b2" },
          { shape: "cyl", h: 6.2, d: 4.4, color: "#7d6aa0" },
          { shape: "cyl", h: 4.8, d: 3.6, color: "#c9a13a" },
          { shape: "cone", h: 1.4, d: 3.0, dTop: 0.6, color: "#2d3038" }
        ],
        summary: {
          tr: "6,5 metrelik altın kaplı aynası ve tenis kortu büyüklüğündeki güneş kalkanı, kaportaya sığması için origami gibi katlanmıştı. Uzayda haftalar süren bir açılma dizisiyle şeklini aldı.",
          en: "Its 6.5-metre gold-coated mirror and tennis-court-sized sunshield were folded like origami to fit inside the fairing. It took weeks of deployments in space to unfold."
        },
        specs: [
          ["maker", "NASA, ESA, CSA — Northrop Grumman"],
          ["mass", "≈ 6,2 t", "≈ 6.2 t"],
          ["diameter", "6,5 m ayna (katlı: ~4,5 m)", "6.5 m mirror (folded: ~4.5 m)"],
          ["role", "Kızılötesi uzay teleskobu, Güneş–Dünya L2 noktasında", "Infrared space telescope at Sun–Earth L2"]
        ]
      },
      {
        id: "fairing",
        name: { tr: "Burun kaportası", en: "Payload fairing" },
        short: { tr: "Koruma", en: "Protection" },
        color: "#ff6b6b",
        side: { count: 1, offset: 0, base: 36.4 },
        shroud: true,
        segments: [
          { shape: "cyl", h: 11.4, d: 5.4, color: "#f4f5f7" },
          { shape: "cone", h: 5.6, d: 5.4, dTop: 0.6, color: "#f4f5f7" }
        ],
        summary: {
          tr: "17 metrelik uzun kaporta iki yarıdan oluşur ve atmosferin yoğun kısmı geçilince ayrılır. Webb uçuşunda, kaporta açılırken içerideki havanın teleskobu zorlamaması için havalandırma delikleri değiştirildi.",
          en: "The 17-metre long fairing has two halves that separate once the rocket is above most of the atmosphere. For Webb its vents were modified so that escaping air would not stress the telescope as the fairing opened."
        },
        specs: [
          ["maker", "RUAG Space"],
          ["length", "17 m", "17 m"],
          ["diameter", "5,4 m", "5.4 m"],
          ["mass", "≈ 2,7 t", "≈ 2.7 t"]
        ]
      }
    ],
    flightTitle: { tr: "Uçuş Profili — James Webb (VA256)", en: "Flight Profile — James Webb (VA256)" },
    flight: [
      { t: "T+0:00",  alt: 0,    vel: 0,    active: ["eap", "epc"], title: { tr: "Kalkış", en: "Liftoff" }, text: { tr: "Vulcain 2 yaklaşık 7 saniyedir yanıyor; yan iticiler ateşlenince roket hemen kalkar.", en: "Vulcain 2 has been running for about seven seconds; once the boosters light, the rocket lifts off at once." } },
      { t: "T+1:05",  alt: 13,   vel: 0.5,  active: ["eap", "epc"], title: { tr: "Maksimum dinamik basınç", en: "Max Q" }, text: { tr: "Aerodinamik yükün en yüksek olduğu an.", en: "Peak aerodynamic stress." } },
      { t: "T+2:22",  alt: 66,   vel: 2.0,  active: "epc", drop: ["eap"], title: { tr: "Yan iticiler ayrılır", en: "Booster separation" }, text: { tr: "Yakıtı biten iki EAP ayrılır ve okyanusa düşer.", en: "The two spent boosters separate and fall into the ocean." } },
      { t: "T+3:22",  alt: 110,  vel: 2.3,  active: "epc", drop: ["fairing"], title: { tr: "Kaporta atılır", en: "Fairing jettison" }, text: { tr: "Kaporta iki yarıya ayrılır; Webb ilk kez açığa çıkar.", en: "The fairing splits in two and Webb is exposed for the first time." } },
      { t: "T+8:53",  alt: 180,  vel: 6.9,  active: "esc-a", drop: ["epc"], title: { tr: "Ana aşama ayrılır", en: "Main stage separation" }, text: { tr: "EPC ayrılır; ESC-A üst aşamasının HM7B motoru ateşlenir.", en: "The EPC separates and the ESC-A's HM7B engine ignites." } },
      { t: "T+24:00", alt: 900,  vel: 10.2, active: null, title: { tr: "Üst aşama kapanır", en: "Upper stage cutoff" }, text: { tr: "Webb'i L2 noktasına giden yola sokan yakış tamamlanır.", en: "The burn that sends Webb on its way to L2 is complete." } },
      { t: "T+27:07", alt: 1400, vel: 9.9,  active: null, drop: ["esc-a"], title: { tr: "Webb ayrılır", en: "Webb separates" }, text: { tr: "Teleskop üst aşamadan ayrılır; birkaç dakika sonra güneş paneli açılır. Fırlatma o kadar isabetliydi ki Webb'in yakıtının ömrü yaklaşık 20 yıla uzadı.", en: "The telescope separates from the upper stage; minutes later its solar array unfolds. The launch was so accurate that Webb's fuel should last about 20 years." } }
    ]
  },

  launchCount: { value: 117, note: { tr: "117", en: "117" } },
  components: ariane5Components,
  featuredMission: "jwst",

  people: {},

  missions: [
    {
      id: "flight-501", name: "Uçuş 501", short: "501", serial: "501", date: "1996-06-04", type: "test", outcome: "failure", key: true,
      image: IMG + "501-fragment.jpg", imageCredit: "Enkazdan bir parça — Deadpan (kamu malı)",
      summary: { tr: "İlk uçuş, kalkıştan 37 saniye sonra yönünü kaybetti ve kendini imha etti. Sebep: Ariane 4'ten alınan yazılımda 64 bitlik bir sayının 16 bitlik bir değişkene sığmayıp taşması. Dört Cluster bilim uydusu da kaybedildi.", en: "The maiden flight veered off course 37 seconds after liftoff and self-destructed. The cause: software reused from Ariane 4 tried to squeeze a 64-bit number into a 16-bit variable, which overflowed. Four Cluster science satellites were lost." },
      highlights: { tr: ["Tarihin en ünlü yazılım hatalarından biri", "Cluster uyduları 2000'de yeniden yapılıp fırlatıldı"], en: ["One of history's most famous software bugs", "Cluster was rebuilt and launched in 2000"] }
    },
    {
      id: "rosetta", name: "Rosetta", short: "ROS", serial: "V158", date: "2004-03-02", type: "science", outcome: "success", key: true,
      image: IMG + "rosetta-67p.jpg", imageCredit: "ESA/Rosetta/NAVCAM, CC BY-SA 3.0 IGO",
      summary: { tr: "On yıllık bir yolculuğun ardından 67P/Çuryumov–Gerasimenko kuyruklu yıldızının yörüngesine giren ilk uzay aracı. Philae iniş aracı bir kuyruklu yıldıza yapılan ilk inişi gerçekleştirdi.", en: "After a ten-year journey it became the first spacecraft to orbit a comet, 67P/Churyumov–Gerasimenko. Its Philae lander made the first landing on a comet." },
      highlights: { tr: ["Kuyruklu yıldız yörüngesine giren ilk araç", "Bir kuyruklu yıldıza ilk iniş (2014)"], en: ["First spacecraft to orbit a comet", "First landing on a comet (2014)"] }
    },
    {
      id: "atv-1", name: "ATV-1 Jules Verne", short: "ATV", serial: "V181", date: "2008-03-09", type: "cargo", outcome: "success",
      image: IMG + "atv1.jpg",
      summary: { tr: "Avrupa'nın ISS'e giden ilk kargo aracı, Ariane 5'in özel ES sürümüyle fırlatıldı. Yaklaşık 20 tonluk kütlesiyle Ariane 5'in taşıdığı en ağır yüklerden biriydi.", en: "Europe's first cargo ship to the ISS, launched on the special Ariane 5 ES version. At about 20 tonnes it was one of the heaviest payloads Ariane 5 ever carried." },
      highlights: { tr: ["ISS'e otomatik kenetlenen ilk Avrupa aracı", "Ariane 5 ES'in ilk uçuşu"], en: ["First European craft to dock automatically with the ISS", "Debut of the Ariane 5 ES"] }
    },
    {
      id: "herschel-planck", name: "Herschel ve Planck", short: "H/P", serial: "V188", date: "2009-05-14", type: "science", outcome: "success",
      image: IMG + "herschel-andromeda.jpg",
      summary: { tr: "İki büyük ESA teleskobu tek roketle fırlatıldı. Herschel, uzaya gönderilmiş en büyük kızılötesi teleskoptu (Webb'e kadar); Planck ise Büyük Patlama'nın kalıntı ışımasını haritaladı.", en: "Two major ESA telescopes on a single rocket. Herschel was the largest infrared telescope flown until Webb; Planck mapped the afterglow of the Big Bang." },
      highlights: { tr: ["Tek fırlatmada iki gözlemevi", "Kozmik mikrodalga arka planın en ayrıntılı haritası"], en: ["Two observatories on one launch", "The most detailed map of the cosmic microwave background"] }
    },
    {
      id: "bepicolombo", name: "BepiColombo", short: "BC", serial: "VA245", date: "2018-10-20", type: "science", outcome: "success",
      image: IMG + "bepicolombo.jpg", imageCredit: "ESA–C. Carreau, CC BY-SA 3.0 IGO",
      summary: { tr: "ESA ve JAXA'nın ortak Merkür görevi. Dokuz gezegen yakın geçişiyle yavaşlayıp Merkür yörüngesine girecek şekilde tasarlandı.", en: "A joint ESA–JAXA mission to Mercury. It was designed to slow down with nine planetary flybys and then enter Mercury orbit." },
      highlights: { tr: ["Avrupa'nın ilk Merkür görevi", "İki yörünge aracı tek yığında"], en: ["Europe's first mission to Mercury", "Two orbiters in a single stack"] }
    },
    {
      id: "jwst", name: "James Webb Uzay Teleskobu", short: "JWST", serial: "VA256", date: "2021-12-25", type: "science", outcome: "success", key: true,
      image: IMG + "jwst-launch.jpg",
      summary: { tr: "Noel sabahı fırlatılan Webb, tarihin en büyük ve en karmaşık uzay teleskobu. Ariane 5 onu o kadar isabetli bir yörüngeye bıraktı ki teleskobun planlanan 10 yıllık yakıtı yaklaşık 20 yıla yetecek.", en: "Launched on Christmas morning, Webb is the largest and most complex space telescope ever built. Ariane 5 placed it so precisely that its planned ten years of fuel should last about twenty." },
      highlights: { tr: ["Tarihin en büyük uzay teleskobu", "Kusursuz yörünge yerleştirme", "~10 milyar $'lık yük"], en: ["Largest space telescope ever", "A near-perfect injection", "A payload worth ~$10 billion"] }
    },
    {
      id: "juice", name: "JUICE", short: "JUI", serial: "VA260", date: "2023-04-14", type: "science", outcome: "success",
      image: IMG + "juice-launch.jpg", imageCredit: "Benoît Seignovert, CC0",
      summary: { tr: "Jüpiter'in buzlu uyduları Ganymede, Callisto ve Europa'yı inceleyecek ESA görevi. Ariane 5'in sondan bir önceki uçuşu ve son bilim fırlatmasıydı.", en: "ESA's mission to Jupiter's icy moons Ganymede, Callisto and Europa. It was Ariane 5's penultimate flight and its last science launch." },
      highlights: { tr: ["Başka bir gezegenin uydusunun yörüngesine girecek ilk araç (Ganymede)", "Ariane 5'in son bilim görevi"], en: ["First spacecraft set to orbit another planet's moon (Ganymede)", "Ariane 5's last science mission"] }
    },
    {
      id: "va261", name: "VA261 — son uçuş", short: "261", serial: "VA261", date: "2023-07-05", type: "satellite", outcome: "success", key: true,
      image: IMG + "rollout.jpg", imageCredit: "Ariane 5 ECA rampaya giderken — elisabetta_monaco, CC BY 2.0",
      summary: { tr: "Ariane 5'in 117. ve son uçuşu: Fransız askeri iletişim uydusu Syracuse 4B ile Alman deneysel uydusu Heinrich Hertz yörüngeye bırakıldı.", en: "Ariane 5's 117th and final flight placed the French military communications satellite Syracuse 4B and the German experimental satellite Heinrich Hertz in orbit." },
      highlights: { tr: ["27 yıllık hizmetin sonu", "Yerini Ariane 6 aldı"], en: ["The end of 27 years of service", "Succeeded by Ariane 6"] }
    }
  ],

  gallery: [
    { src: IMG + "hero.jpg", caption: { tr: "Webb'i taşıyan Ariane 5 rampada, Aralık 2021", en: "Ariane 5 with Webb on the pad, December 2021" }, credit: "NASA / Bill Ingalls" },
    { src: IMG + "jwst-launch.jpg", caption: { tr: "Webb kalkışı, 25 Aralık 2021", en: "Webb launch, 25 December 2021" }, credit: "NASA / Chris Gunn" },
    { src: IMG + "jwst-rollout.jpg", caption: { tr: "Montaj binasından çıkış", en: "Rolling out of the assembly building" }, credit: "NASA / Bill Ingalls" },
    { src: IMG + "juice-launch.jpg", caption: { tr: "JUICE fırlatması, Nisan 2023", en: "JUICE launch, April 2023" }, credit: "Benoît Seignovert, CC0" },
    { src: IMG + "over-ocean.jpg", caption: { tr: "Okyanustan görülen bir Ariane 5 fırlatması (2019)", en: "An Ariane 5 launch seen from the ocean (2019)" }, credit: "Wehwalt, CC BY-SA 4.0" },
    { src: IMG + "rollout.jpg", caption: { tr: "Ariane 5 ECA rampaya giderken", en: "Ariane 5 ECA heading to the pad" }, credit: "elisabetta_monaco, CC BY 2.0" },
    { src: IMG + "rosetta-67p.jpg", caption: { tr: "Rosetta'nın gözünden 67P kuyruklu yıldızı", en: "Comet 67P as seen by Rosetta" }, credit: "ESA/Rosetta/NAVCAM, CC BY-SA 3.0 IGO" },
    { src: IMG + "atv1.jpg", caption: { tr: "ATV-1 Jules Verne ISS'e yaklaşırken", en: "ATV-1 Jules Verne approaching the ISS" }, credit: "NASA" },
    { src: IMG + "bepicolombo.jpg", caption: { tr: "BepiColombo test merkezinde", en: "BepiColombo at the test centre" }, credit: "ESA–C. Carreau, CC BY-SA 3.0 IGO" }
  ],

  trivia: [
    { tr: "Uçuş 501'in kaybı, yazılım güvenilirliği derslerinde hâlâ bir numaralı örnek olarak anlatılır.", en: "The loss of Flight 501 is still the classic case study in software reliability courses." },
    { tr: "Kourou ekvatorun yalnızca ~5° kuzeyindedir; bu, yerdurağan yörüngeye giden uydular için büyük bir yakıt avantajıdır.", en: "Kourou lies only about 5° north of the equator — a big fuel saving for satellites headed to geostationary orbit." },
    { tr: "Türksat 3A uydusu (2008) ve Eurasiasat 1 / Türksat 2A (2001) Ariane 5 ile fırlatıldı.", en: "The Türksat 3A (2008) and Eurasiasat 1 / Türksat 2A (2001) satellites were launched on Ariane 5." },
    { tr: "Kalkış kütlesinin yaklaşık %70'i iki yan iticiden oluşur.", en: "About 70% of the liftoff mass is in the two solid boosters." },
    { tr: "Webb, Avrupa'nın projeye katkısının bir parçası olarak Ariane 5 ile fırlatıldı.", en: "Webb flew on Ariane 5 as part of Europe's contribution to the project." }
  ]
};

export default ariane5;
