/* Falcon 9 (Block 5, Crew Dragon yapılandırması) — içerik verisi / content data.
   Rakamlar yaklaşıktır; kaynak: SpaceX, NASA, Falcon 9 kullanıcı kılavuzu.
   Figures are approximate; sources: SpaceX, NASA, Falcon 9 user's guide. */
import type { Rocket } from "./types";
import { falcon9Components } from "./falcon-9-components";

const IMG = "assets/img/falcon-9/";

const falcon9: Rocket = {
  id: "falcon-9",
  name: "Falcon 9",
  country: "us",
  agency: "spacex",
  heroImage: IMG + "hero.jpg",
  heroPosition: "center 60%",
  tagline: {
    tr: "Birinci aşaması geri dönüp dikey iniş yapan ve yeniden uçan ilk yörünge roketi.",
    en: "The first orbital rocket whose first stage flies back, lands upright and flies again."
  },

  stats: [
    { key: "height",   value: 70,    unit: "m",  label: { tr: "Yükseklik (kaporta ile)", en: "Height (with fairing)" } },
    { key: "mass",     value: 549,   unit: "t",  label: { tr: "Kalkış kütlesi", en: "Liftoff mass" } },
    { key: "thrust",   value: 7.6,   unit: "MN", decimals: 1, label: { tr: "Kalkış itkisi", en: "Liftoff thrust" } },
    { key: "leo",      value: 22.8,  unit: "t",  decimals: 1, label: { tr: "Alçak yörüngeye yük (tek kullanımlık)", en: "Payload to LEO (expendable)" } },
    { key: "launches", value: 580,   unit: "+",  label: { tr: "Fırlatma (2025 sonu, yaklaşık)", en: "Launches (end of 2025, approx.)" } },
    { key: "engines",  value: 10,    unit: "",   label: { tr: "Merlin motoru (9 + 1)", en: "Merlin engines (9 + 1)" } }
  ],

  facts: [
    { k: { tr: "Görev", en: "Function" }, v: { tr: "Orta-ağır sınıf, kısmen yeniden kullanılabilir fırlatma aracı", en: "Partially reusable medium-lift launch vehicle" } },
    { k: { tr: "Ülke", en: "Country" }, v: { tr: "ABD", en: "United States" } },
    { k: { tr: "Üretici", en: "Manufacturer" }, v: { tr: "SpaceX (Hawthorne, Kaliforniya)", en: "SpaceX (Hawthorne, California)" } },
    { k: { tr: "Aşama sayısı", en: "Stages" }, v: { tr: "2", en: "2" } },
    { k: { tr: "Çap", en: "Diameter" }, v: { tr: "3,7 m", en: "3.7 m (12 ft)" } },
    { k: { tr: "Hizmet yılları", en: "Service years" }, v: { tr: "2010 – günümüz", en: "2010 – present" } },
    { k: { tr: "Fırlatma yerleri", en: "Launch sites" }, v: { tr: "Cape Canaveral SLC-40, Kennedy LC-39A, Vandenberg SLC-4E", en: "Cape Canaveral SLC-40, Kennedy LC-39A, Vandenberg SLC-4E" } },
    { k: { tr: "Sonuç", en: "Record" }, v: { tr: "Uçuşta 2 başarısızlık (CRS-7, 2015; Starlink 9-3, 2024) ve 1 kısmi başarısızlık (CRS-1, 2012); 2016'da bir roket rampada test sırasında patladı (Amos-6)", en: "2 in-flight failures (CRS-7, 2015; Starlink 9-3, 2024) and 1 partial failure (CRS-1, 2012); one rocket exploded on the pad during a 2016 test (Amos-6)" } },
    { k: { tr: "Fırlatma başı fiyat", en: "Price per launch" }, v: { tr: "≈ 70 milyon $ (liste fiyatı)", en: "≈ $70 million (list price)" } }
  ],

  overview: {
    tr: [
      "Falcon 9, SpaceX'in geliştirdiği iki aşamalı, sıvı yakıtlı bir roket. Adını Star Wars'taki Millennium Falcon'dan ve birinci aşamadaki dokuz Merlin motorundan alır. İki aşama da kerosen (RP-1) ve sıvı oksijen yakar; yakıt, daha yoğun olsun diye çok soğutularak yüklenir.",
      "Roketi benzersiz kılan şey birinci aşamanın geri dönüşü: aşama ayrıldıktan sonra motorlarını yeniden ateşleyerek fren yapar, ızgara kanatçıklarıyla yön bulur ve dört bacağının üzerine ya karaya ya da okyanustaki insansız bir mavnaya iner. İlk başarılı iniş Aralık 2015'te gerçekleşti; bugün tek bir birinci aşama onlarca kez uçabiliyor.",
      "Falcon 9, 2020'de Crew Dragon ile astronot taşımaya başladı ve 2011'de emekliye ayrılan Uzay Mekiği'nden sonra ABD'den yörüngeye ilk insanlı fırlatmayı yaptı. Starlink takımyıldızı, kargo ve yolcu Dragon uçuşları, ticari uydular ve bilim görevleriyle tarihte en sık uçan roketlerden biri oldu."
    ],
    en: [
      "Falcon 9 is a two-stage, liquid-fuelled rocket built by SpaceX. It is named after Star Wars' Millennium Falcon and the nine Merlin engines on its first stage. Both stages burn kerosene (RP-1) and liquid oxygen, loaded super-chilled so that more fits into the tanks.",
      "What makes it unique is the return of the first stage: after separation it relights its engines to brake, steers with grid fins and lands on four legs, either back on land or on an uncrewed barge at sea. The first successful landing came in December 2015; today a single booster can fly dozens of times.",
      "In 2020 Falcon 9 began flying astronauts aboard Crew Dragon — the first crewed orbital launch from the United States since the Space Shuttle retired in 2011. With the Starlink constellation, crew and cargo Dragons, commercial satellites and science missions, it has become one of the most frequently flown rockets in history."
    ]
  },

  vehicle: {
    totalHeight: 65,
    maxDiameter: 4.0,
    stages: [
      {
        id: "f9-s1",
        name: { tr: "Birinci aşama", en: "First stage" },
        short: { tr: "1. aşama · yeniden kullanılır", en: "Stage 1 · reusable" },
        color: "#ff8a3d",
        segments: [
          { shape: "cyl", h: 33.8, d: 3.66, color: "#eef0f3", decor: "f9-legs", bands: [[0, 0.5, "#2a2d33"]] },
          { shape: "cyl", h: 6.3, d: 3.66, color: "#1b1e24", decor: "grid-fins" }
        ],
        engines: { at: 1.1, xs: [-1.15, 0, 1.15], bell: 0.92, length: 2.2, count: 9 },
        summary: {
          tr: "Dokuz Merlin 1D motoru 'Octaweb' adı verilen sekizgen bir düzende sıralanır. Ayrıldıktan sonra geri dönüp iner: yukarıdaki siyah ara bölümde dört ızgara kanatçık, alt kısımda katlanmış dört karbon fiber bacak vardır.",
          en: "Nine Merlin 1D engines sit in an octagonal 'Octaweb' layout. After separation the stage flies back and lands: four grid fins sit on the black interstage at the top, and four folded carbon-fibre legs at the bottom."
        },
        specs: [
          ["maker", "SpaceX"],
          ["length", "≈ 41,2 m (ara bölüm dahil)", "≈ 41.2 m (incl. interstage)"],
          ["diameter", "3,7 m", "3.7 m"],
          ["engines", "9 × Merlin 1D", "9 × Merlin 1D"],
          ["propellant", "RP-1 (kerosen) / sıvı oksijen", "RP-1 (kerosene) / liquid oxygen"],
          ["thrust", "≈ 7 600 kN (deniz seviyesi)", "≈ 7,600 kN (sea level)"],
          ["burn", "≈ 160 s", "≈ 160 s"],
          ["role", "Ayrıldıktan sonra karaya ya da mavnaya iner", "Lands on a pad or a drone ship after separation"]
        ]
      },
      {
        id: "f9-s2",
        name: { tr: "İkinci aşama", en: "Second stage" },
        short: { tr: "2. aşama", en: "Stage 2" },
        color: "#ffd166",
        segments: [ { shape: "cyl", h: 13.4, d: 3.66, color: "#eef0f3", bands: [[12.9, 13.4, "#c9ccd2"]] } ],
        engines: { at: 0.2, xs: [0], bell: 3.2, length: 4.2 },
        summary: {
          tr: "Tek bir vakum Merlin motoru (MVac) taşır; dev nozulu kalkışta ara bölümün içinde saklıdır. Birkaç kez yeniden ateşlenebilir. Bugün ikinci aşama yeniden kullanılmaz.",
          en: "It carries a single vacuum Merlin (MVac) whose huge nozzle is tucked inside the interstage at launch. It can relight several times. The second stage is not reused today."
        },
        specs: [
          ["maker", "SpaceX"],
          ["length", "≈ 13,8 m", "≈ 13.8 m"],
          ["diameter", "3,7 m", "3.7 m"],
          ["engines", "1 × Merlin 1D Vakum", "1 × Merlin 1D Vacuum"],
          ["propellant", "RP-1 / sıvı oksijen", "RP-1 / liquid oxygen"],
          ["thrust", "≈ 981 kN (vakum)", "≈ 981 kN (vacuum)"],
          ["burn", "≈ 400 s", "≈ 400 s"]
        ]
      },
      {
        id: "dragon",
        name: { tr: "Crew Dragon", en: "Crew Dragon" },
        short: { tr: "Uzay aracı", en: "Spacecraft" },
        color: "#7bdff2",
        segments: [
          { shape: "cyl", h: 3.1, d: 3.7, color: "#eef0f3", bands: [[0.35, 2.8, "#1c2333"]] },
          { shape: "cyl", h: 0.5, d: 3.7, dTop: 4.0, color: "#2a2d33" },
          { shape: "cone", h: 2.9, d: 4.0, dTop: 2.2, color: "#f2f3f5" },
          { shape: "cone", h: 1.1, d: 2.2, dTop: 0.5, color: "#f2f3f5" }
        ],
        summary: {
          tr: "Yedi kişiye kadar tasarlanan (NASA uçuşlarında dört kişi) kapsül ve güneş panelli 'gövde' (trunk). Kaçış kulesi yoktur: acil durumda yan duvarlardaki SuperDraco motorları kapsülü roketten uzaklaştırır.",
          en: "A capsule designed for up to seven (four on NASA flights) plus a solar-panelled 'trunk'. There is no escape tower: in an emergency, SuperDraco engines in the side walls push the capsule away from the rocket."
        },
        specs: [
          ["maker", "SpaceX"],
          ["height", "≈ 8,1 m (gövde dahil)", "≈ 8.1 m (with trunk)"],
          ["diameter", "4,0 m", "4.0 m"],
          ["crew", "4 (NASA görevleri) – 7'ye kadar", "4 (NASA missions) – up to 7"],
          ["mass", "≈ 12,5 t", "≈ 12.5 t"],
          ["role", "Mürettebatı ISS'e ve yörüngeye taşır, okyanusa paraşütle iner", "Carries crews to the ISS and orbit, splashes down under parachutes"]
        ]
      }
    ],
    flightTitle: { tr: "Uçuş Profili — Crew Dragon (Demo-2)", en: "Flight Profile — Crew Dragon (Demo-2)" },
    flight: [
      { t: "T+0:00",  alt: 0,   vel: 0,    active: "f9-s1", title: { tr: "Kalkış", en: "Liftoff" }, text: { tr: "Dokuz Merlin motoru tam güce ulaşır ve roket rampadan ayrılır.", en: "All nine Merlins reach full thrust and the rocket leaves the pad." } },
      { t: "T+1:02",  alt: 12,  vel: 0.45, active: "f9-s1", title: { tr: "Maksimum dinamik basınç", en: "Max Q" }, text: { tr: "Aerodinamik yük en yüksek seviyede; motorlar bu an için kısılır.", en: "Peak aerodynamic stress; the engines are throttled down for it." } },
      { t: "T+2:33",  alt: 68,  vel: 2.1,  active: "f9-s1", title: { tr: "Ana motorların kapanması (MECO)", en: "Main engine cutoff (MECO)" }, text: { tr: "Birinci aşamanın dokuz motoru kapanır.", en: "The first stage's nine engines shut down." } },
      { t: "T+2:36",  alt: 72,  vel: 2.1,  active: "f9-s2", drop: ["f9-s1"], title: { tr: "Aşama ayrılması", en: "Stage separation" }, text: { tr: "Birinci aşama ayrılır; ikinci aşamanın vakum Merlin'i ateşlenir. Ayrılan aşama dönüp iniş için yol alır.", en: "The first stage separates and the second stage's vacuum Merlin ignites. The booster flips around and heads for its landing." } },
      { t: "T+8:47",  alt: 200, vel: 7.5,  active: null,    title: { tr: "İkinci aşamanın kapanması (SECO)", en: "Second engine cutoff (SECO)" }, text: { tr: "Yörüngeye ulaşıldı. Bu sırada birinci aşama Atlantik'teki mavnaya inmiş olur.", en: "Orbit is reached. By now the first stage has landed on the drone ship in the Atlantic." } },
      { t: "T+12:00", alt: 210, vel: 7.6,  active: null,    drop: ["f9-s2"], title: { tr: "Crew Dragon ayrılır", en: "Crew Dragon separates" }, text: { tr: "Dragon ikinci aşamadan ayrılır ve burun kapağını açarak ISS'e doğru yol almaya başlar.", en: "Dragon separates from the second stage, opens its nose cone and begins its chase of the ISS." } },
      { t: "T+19:00:00", alt: 420, vel: 7.7, active: null,  title: { tr: "ISS'e kenetlenme", en: "Docking with the ISS" }, text: { tr: "Yaklaşık 19 saat sonra Dragon istasyona otomatik olarak kenetlenir.", en: "About 19 hours later Dragon docks with the station autonomously." } }
    ]
  },

  components: falcon9Components,
  featuredMission: "demo-2",
  launchCount: { value: 580, note: { tr: "≈ 580", en: "≈ 580" } },

  people: {
    hurley: "Doug Hurley", behnken: "Bob Behnken",
    isaacman: "Jared Isaacman", proctor: "Sian Proctor", arceneaux: "Hayley Arceneaux", sembroski: "Chris Sembroski",
    lopezalegria: "Michael López-Alegría", villadei: "Walter Villadei", gezeravci: "Alper Gezeravcı", wandt: "Marcus Wandt",
    poteet: "Scott Poteet", gillis: "Sarah Gillis", menon: "Anna Menon"
  },

  missions: [
    {
      id: "cots-1", name: "COTS Demo 1", short: "C1", serial: "B0002", date: "2010-12-08", type: "test", outcome: "success",
      image: IMG + "cots1.jpg",
      summary: { tr: "Falcon 9'un ikinci uçuşu. İlk Dragon kapsülü yörüngeye çıktı, iki tur attı ve Pasifik'e inerek kurtarıldı — bunu başaran ilk özel şirket aracı.", en: "Falcon 9's second flight. The first Dragon capsule reached orbit, made two orbits and was recovered from the Pacific — the first privately built spacecraft to do so." },
      highlights: { tr: ["Yörüngeden dönen ilk ticari kapsül", "ISS kargo sözleşmesinin yolunu açtı"], en: ["First commercial capsule recovered from orbit", "Paved the way for ISS cargo flights"] }
    },
    {
      id: "crs-7", name: "CRS-7", short: "C7", serial: "B1018", date: "2015-06-28", type: "cargo", outcome: "failure",
      image: IMG + "crs7.jpg",
      summary: { tr: "ISS'e kargo götüren roket, kalkıştan 139 saniye sonra ikinci aşamadaki bir helyum tankı desteğinin kırılmasıyla parçalandı. Falcon 9'un ilk uçuş başarısızlığıydı.", en: "Carrying cargo to the ISS, the rocket broke apart 139 seconds after liftoff when a strut holding a helium tank in the second stage failed. It was Falcon 9's first in-flight failure." },
      highlights: { tr: ["İlk uçuş başarısızlığı", "Kusurlu çelik destek parçası", "Tasarım iyileştirmeleri 'Full Thrust' sürümüne taşındı"], en: ["First in-flight failure", "A faulty steel strut", "Fixes rolled into the 'Full Thrust' version"] }
    },
    {
      id: "orbcomm-og2", name: "ORBCOMM OG2 (Uçuş 20)", short: "LZ1", serial: "B1019", date: "2015-12-22", type: "satellite", outcome: "success", key: true,
      image: IMG + "orbcomm2-landing.jpg",
      summary: { tr: "11 iletişim uydusunu yörüngeye bıraktıktan sonra birinci aşama Cape Canaveral'daki Landing Zone 1'e dikey olarak indi. Bir yörünge roketinin ilk başarılı geri dönüşüydü.", en: "After releasing 11 communications satellites, the first stage landed upright at Landing Zone 1 at Cape Canaveral — the first time an orbital booster came back and landed." },
      highlights: { tr: ["Bir yörünge roketinin ilk dikey inişi", "'Full Thrust' sürümünün ilk uçuşu"], en: ["First vertical landing of an orbital booster", "Debut of the 'Full Thrust' version"] }
    },
    {
      id: "crs-8", name: "CRS-8", short: "C8", serial: "B1021", date: "2016-04-08", type: "cargo", outcome: "success",
      image: IMG + "crs8-droneship.jpg",
      summary: { tr: "ISS'e şişirilebilir BEAM modülünü götürdü. Birinci aşama, okyanustaki 'Of Course I Still Love You' adlı insansız mavnaya inen ilk aşama oldu.", en: "Delivered the inflatable BEAM module to the ISS. The first stage became the first to land on the drone ship 'Of Course I Still Love You' at sea." },
      highlights: { tr: ["Denizde ilk başarılı iniş", "BEAM şişirilebilir modülü"], en: ["First successful landing at sea", "BEAM inflatable module"] }
    },
    {
      id: "ses-10", name: "SES-10", short: "S10", serial: "B1021.2", date: "2017-03-30", type: "satellite", outcome: "success", key: true,
      image: IMG + "ses10-landing.jpg",
      summary: { tr: "Daha önce CRS-8'i uçurmuş birinci aşama ikinci kez uçtu ve yine indi. Bir yörünge roketi aşamasının ilk yeniden kullanımıydı.", en: "The first stage that had flown CRS-8 flew again — and landed again. It was the first reuse of an orbital-class booster." },
      highlights: { tr: ["İlk 'kullanılmış' birinci aşama", "Burun kaportasının ilk kurtarılması"], en: ["First reflown booster", "First fairing recovered"] }
    },
    {
      id: "demo-2", name: "Crew Dragon Demo-2", short: "D2", serial: "B1058", date: "2020-05-30", type: "crewed", outcome: "success", key: true,
      image: IMG + "demo2-launch.jpg",
      crew: [["hurley", "CDR"], ["behnken", "JOC"]],
      craft: "Endeavour",
      summary: { tr: "2011'de Uzay Mekiği emekliye ayrıldıktan sonra ABD topraklarından yörüngeye ilk insanlı fırlatma. Bob Behnken ve Doug Hurley ISS'e gidip iki ay kaldı.", en: "The first crewed orbital launch from US soil since the Space Shuttle retired in 2011. Bob Behnken and Doug Hurley flew to the ISS and stayed for two months." },
      highlights: { tr: ["Özel bir şirketin ilk insanlı yörünge uçuşu", "ABD'den 9 yıl sonra ilk insanlı fırlatma", "Kalkış, Apollo 11'in rampası LC-39A'dan"], en: ["First crewed orbital flight by a private company", "First crewed US launch in nine years", "Launched from Apollo 11's pad, LC-39A"] }
    },
    {
      id: "inspiration4", name: "Inspiration4", short: "I4", serial: "B1062", date: "2021-09-16", type: "crewed", outcome: "success", key: true,
      image: IMG + "inspiration4.jpg",
      crew: [["isaacman", "CDR"], ["proctor", "PLT"], ["arceneaux", "MS"], ["sembroski", "MS"]],
      craft: "Resilience",
      summary: { tr: "Mürettebatının tamamı profesyonel olmayan sivillerden oluşan ilk yörünge uçuşu. Dört kişi üç gün boyunca ~585 km yükseklikte Dünya'nın etrafında döndü ve St. Jude Çocuk Hastanesi için bağış topladı.", en: "The first orbital flight with an all-civilian crew. Four people circled Earth for three days at about 585 km and raised money for St. Jude Children's Research Hospital." },
      highlights: { tr: ["Tamamı sivil ilk yörünge mürettebatı", "Kapsülün tepesinde cam kubbe", "Hubble'dan bile yüksek yörünge"], en: ["First all-civilian orbital crew", "A glass cupola in the nose", "An orbit higher than Hubble's"] }
    },
    {
      id: "ax-3", name: "Axiom Mission 3 (Ax-3)", short: "Ax3", serial: "B1080", date: "2024-01-18", type: "crewed", outcome: "success", key: true,
      image: IMG + "ax3-iss.jpg",
      crew: [["lopezalegria", "CDR"], ["villadei", "PLT"], ["gezeravci", "MS"], ["wandt", "MS"]],
      craft: "Freedom",
      summary: { tr: "Türkiye'nin ilk astronotu Alper Gezeravcı'yı uzaya taşıyan ticari görev. Ekip ISS'te iki haftadan uzun kaldı; Gezeravcı 13 bilimsel deney yürüttü.", en: "The commercial mission that flew Türkiye's first astronaut, Alper Gezeravcı. The crew spent more than two weeks on the ISS, where Gezeravcı ran 13 scientific experiments." },
      highlights: { tr: ["Türkiye'nin ilk astronotu", "Tamamı Avrupalı ilk ticari mürettebat", "ISS'te ~18 gün"], en: ["Türkiye's first astronaut", "First all-European commercial crew", "About 18 days on the ISS"] }
    },
    {
      id: "turksat-6a", name: "Türksat 6A", short: "T6A", date: "2024-07-08", type: "satellite", outcome: "success",
      image: IMG + "turksat6a.jpg", imageCredit: "Fotoğraf: Kayra, CC BY 4.0 (uydu maketi)",
      summary: { tr: "Türkiye'nin yerli olarak tasarlanıp üretilen ilk haberleşme uydusu Falcon 9 ile yerdurağan transfer yörüngesine fırlatıldı.", en: "Türkiye's first domestically designed and built communications satellite was launched by Falcon 9 into geostationary transfer orbit." },
      highlights: { tr: ["İlk yerli Türk haberleşme uydusu", "Türksat 5A ve 5B de Falcon 9 ile fırlatılmıştı"], en: ["First indigenous Turkish communications satellite", "Türksat 5A and 5B also flew on Falcon 9"] }
    },
    {
      id: "polaris-dawn", name: "Polaris Dawn", short: "PD", serial: "B1083", date: "2024-09-10", type: "crewed", outcome: "success", key: true,
      image: IMG + "polaris-dawn.jpg",
      crew: [["isaacman", "CDR"], ["poteet", "PLT"], ["gillis", "MS"], ["menon", "MS"]],
      craft: "Resilience",
      summary: { tr: "İlk ticari uzay yürüyüşü. Mürettebat ~1 400 km'ye kadar çıkarak Apollo'dan bu yana insanların ulaştığı en yüksek yörüngede bulundu.", en: "The first commercial spacewalk. The crew climbed to about 1,400 km — the highest Earth orbit reached by humans since Apollo." },
      highlights: { tr: ["İlk ticari uzay yürüyüşü", "Apollo'dan bu yana en yüksek insanlı yörünge", "Starlink lazer bağlantısı testi"], en: ["First commercial spacewalk", "Highest crewed orbit since Apollo", "Starlink laser link tested"] }
    }
  ],

  gallery: [
    { src: IMG + "hero.jpg", caption: { tr: "Inspiration4 gece fırlatması, Eylül 2021", en: "Inspiration4 night launch, September 2021" }, credit: "U.S. Space Force" },
    { src: IMG + "demo2-launch.jpg", caption: { tr: "Demo-2 kalkışı — LC-39A, 30 Mayıs 2020", en: "Demo-2 liftoff — LC-39A, 30 May 2020" }, credit: "NASA / Joel Kowsky" },
    { src: IMG + "lz1.jpg", caption: { tr: "Landing Zone 1'e inmiş ilk birinci aşama (Aralık 2015)", en: "The first booster ever landed, at Landing Zone 1 (December 2015)" }, credit: "SpaceX (CC0)" },
    { src: IMG + "crs8-droneship.jpg", caption: { tr: "CRS-8: mavnaya inen ilk aşama", en: "CRS-8: the first booster to land on a drone ship" }, credit: "SpaceX (CC0)" },
    { src: IMG + "ses10-landing.jpg", caption: { tr: "SES-10: yeniden uçan aşamanın inişi", en: "SES-10: the reflown booster coming in to land" }, credit: "SpaceX (CC0)" },
    { src: IMG + "endeavour.jpg", caption: { tr: "Crew Dragon Endeavour, ISS'e yaklaşırken", en: "Crew Dragon Endeavour approaching the ISS" }, credit: "NASA" },
    { src: IMG + "ax3-iss.jpg", caption: { tr: "Ax-3 ekibi ISS'te: Alper Gezeravcı (ön sırada)", en: "The Ax-3 crew aboard the ISS, with Alper Gezeravcı" }, credit: "NASA / J. Moghbeli" },
    { src: IMG + "starlink-launch.jpg", caption: { tr: "Bir Starlink fırlatması, Cape Canaveral", en: "A Starlink launch from Cape Canaveral" }, credit: "U.S. Space Force / Gwendolyn Kurzen" },
    { src: IMG + "polaris-dawn.jpg", caption: { tr: "Polaris Dawn, Eylül 2024", en: "Polaris Dawn, September 2024" }, credit: "U.S. Space Force / Joshua Conti" },
    { src: IMG + "crs7.jpg", caption: { tr: "CRS-7'nin T+139 s'de parçalanması", en: "CRS-7 breaking apart at T+139 s" }, credit: "NASA" }
  ],

  trivia: [
    { tr: "Birinci aşama, iniş için ~8 000 km/sa hızdan sıfıra kadar yavaşlar ve okyanustaki 50 m genişliğindeki bir mavnaya isabet eder.", en: "To land, the first stage slows from about 8,000 km/h to zero and hits a barge only about 50 m wide." },
    { tr: "Izgara kanatçıklar ilk uçuşlarda alüminyumdandı ve yanıyordu; Block 5'ten itibaren dökme titanyumdan yapılıyor.", en: "The grid fins were aluminium at first and scorched on re-entry; since Block 5 they are cast titanium." },
    { tr: "Mavnaların adları bilimkurgu yazarı Iain M. Banks'in romanlarındaki gemilerden geliyor: 'Of Course I Still Love You', 'Just Read the Instructions', 'A Shortfall of Gravitas'.", en: "The drone ships are named after starships in Iain M. Banks' novels: 'Of Course I Still Love You', 'Just Read the Instructions', 'A Shortfall of Gravitas'." },
    { tr: "Falcon 9 fırlatmalarının büyük çoğunluğu SpaceX'in kendi internet uydusu Starlink içindir.", en: "Most Falcon 9 launches carry SpaceX's own Starlink internet satellites." },
    { tr: "Türksat 5A (2021), Türksat 5B (2021) ve Türksat 6A (2024) uydularının üçü de Falcon 9 ile fırlatıldı.", en: "Türksat 5A (2021), Türksat 5B (2021) and Türksat 6A (2024) were all launched on Falcon 9." }
  ]
};

export default falcon9;
