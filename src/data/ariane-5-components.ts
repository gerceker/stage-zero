import type { Component } from "./types";

/* Ariane 5 parçaları. Koordinatlar metre; src/rocket3d/parts/models2.tsx ile aynı eksende.
   Ariane 5 components. Coordinates in metres, same frame as src/rocket3d/parts/models2.tsx. */
export const ariane5Components: Component[] = [
  {
    id: "fairing",
    model: "ariane-fairing",
    name: { tr: "Kaporta ve James Webb", en: "Fairing and James Webb" },
    short: { tr: "Faydalı yük bölümü", en: "Payload section" },
    summary: {
      tr: "Ariane 5'in uzun kaportası 5,4 m çapındaki en geniş yük bölümlerinden biriydi. James Webb Uzay Teleskobu tenis kortu büyüklüğündeki güneş kalkanı ve 6,5 m'lik aynasıyla bu bölüme ancak origami gibi katlanarak sığabildi. Kaporta yaklaşık 3,5 dakika sonra, atmosferin büyük kısmı geride kalınca iki yarıya ayrılıp atıldı.",
      en: "Ariane 5's long fairing, 5.4 m across, was one of the widest payload compartments available. The James Webb Space Telescope, with its tennis-court-sized sunshield and 6.5 m mirror, fitted inside only by folding up like origami. About 3.5 minutes after launch, once most of the atmosphere was behind it, the fairing split into two halves and fell away."
    },
    action: { tr: "Kaportayı aç", en: "Open the fairing" },
    specs: [
      ["height", "17 m (uzun kaporta)", "17 m (long fairing)"],
      ["diameter", "5,4 m", "5.4 m"],
      ["mass", "≈ 6,2 t (JWST)", "≈ 6.2 t (JWST)"],
      ["maker", "RUAG Space (kaporta)", "RUAG Space (fairing)"]
    ],
    hotspots: [
      { pos: [0, 15.6, 1.5], label: { tr: "Kaporta", en: "Fairing" }, text: { tr: "Karbon kompozit iki yarım. Pnömatik bir hat ve piroteknik fitil onları ayırıp yanlara iter.", en: "Two carbon-composite halves. A pneumatic line and a pyrotechnic cord split them and push them aside." } },
      { pos: [0, 7.4, 0.35], inside: true, label: { tr: "Birincil ayna (katlı)", en: "Primary mirror (folded)" }, text: { tr: "18 altıgen berilyum segment, altın kaplı. Yan kanatlar geriye katlanmıştı; uzayda açılıp tek bir 6,5 m'lik ayna oldu.", en: "Eighteen hexagonal beryllium segments coated with gold. The side wings were folded back, then opened in space into a single 6.5 m mirror." } },
      { pos: [0, 6.1, 1.6], inside: true, label: { tr: "İkincil ayna", en: "Secondary mirror" }, text: { tr: "Üç kollu bir destekte katlı dururdu; uzayda açılınca birincil aynanın 7 m önüne yerleşti.", en: "It sat folded on a three-legged support; once deployed in space it stood 7 m in front of the primary mirror." } },
      { pos: [0, 3.6, 1.98], inside: true, label: { tr: "Güneş kalkanı paletleri", en: "Sunshield pallets" }, text: { tr: "Beş kat Kapton zar burada katlıydı. Açılınca 21 × 14 m'lik bir kalkan olup teleskobu −230 °C'ye kadar soğuttu.", en: "Five layers of Kapton membrane were folded here. Deployed, they formed a 21 × 14 m shield that cools the telescope to about −230 °C." } },
      { pos: [0, -0.5, 2.75], label: { tr: "Donanım bölmesi", en: "Vehicle equipment bay" }, text: { tr: "Roketin beyni: uçuş bilgisayarları, seyrüsefer sistemi ve telemetri.", en: "The rocket's brain: flight computers, navigation and telemetry." } }
    ],
    frame: { center: [0, 7.8, 0], radius: 14 },
    actionFrame: { center: [0, 7.4, 0], radius: 15 },
    human: [4.6, 1.2],
    floor: -1.2
  },
  {
    id: "vulcain-2",
    model: "vulcain2",
    name: { tr: "Vulcain 2 Motoru", en: "Vulcain 2 Engine" },
    short: { tr: "Ana aşama motoru", en: "Core-stage engine" },
    summary: {
      tr: "Ariane 5'in ana aşamasını (EPC) iten sıvı hidrojen/sıvı oksijen motoru. Yerde ateşlenir ve yaklaşık 9 dakika boyunca, yan iticiler atıldıktan sonra da tek başına çalışır. Hidrojen ve oksijen için iki ayrı turbopompası vardır. Gaz üretecinin egzozu nozulun yan tarafından dışarı atılır.",
      en: "The liquid-hydrogen/liquid-oxygen engine that drives Ariane 5's core stage (EPC). It is ignited on the ground and runs for about nine minutes, continuing alone after the boosters drop away. It has separate turbopumps for hydrogen and oxygen. Exhaust from the gas generator is dumped out through the side of the nozzle."
    },
    specs: [
      ["thrust", "≈ 1.360 kN (vakum)", "≈ 1,360 kN (vacuum)"],
      ["height", "≈ 3,6 m", "≈ 3.6 m"],
      ["diameter", "2,1 m (nozul çıkışı)", "2.1 m (nozzle exit)"],
      ["burn", "≈ 540 s"],
      ["propellant", "Sıvı hidrojen / sıvı oksijen", "Liquid hydrogen / liquid oxygen"],
      ["maker", "Safran (Snecma)"]
    ],
    hotspots: [
      { pos: [0, 0.6, 0.98], label: { tr: "Nozul uzantısı", en: "Nozzle extension" }, text: { tr: "Isı, yüzeyden ince bir soğuk gaz akışıyla uzaklaştırılır. 2002'deki V157 uçuşunda bu nozulun bozulması roketin kaybına yol açtı.", en: "Heat is carried away from its surface by a thin film of cool gas. A failure of this nozzle destroyed the rocket on flight V157 in 2002." } },
      { pos: [0, 2.55, 0.35], label: { tr: "Rejeneratif soğutmalı boğaz", en: "Regeneratively cooled throat" }, text: { tr: "Sıvı hidrojen, yanma odasına girmeden önce yüzlerce kanaldan geçerek duvarı soğutur.", en: "Liquid hydrogen flows through hundreds of channels to cool the wall before it enters the chamber." } },
      { pos: [0.75, 2.7, 0.1], label: { tr: "Hidrojen turbopompası", en: "Hydrogen turbopump" }, text: { tr: "Dakikada ≈ 33.000 devirle döner; hidrojen çok hafif olduğu için ayrı ve hızlı bir pompa gerekir.", en: "It spins at about 33,000 rpm. Hydrogen is so light that it needs its own fast pump." } },
      { pos: [-0.75, 2.7, 0.1], label: { tr: "Oksijen turbopompası", en: "Oxygen turbopump" }, text: { tr: "Daha yavaş döner ama çok daha yoğun sıvıyı basar.", en: "It spins more slowly but pumps a much denser liquid." } },
      { pos: [0, 1.72, 0.75], label: { tr: "Egzoz halkası", en: "Exhaust manifold" }, text: { tr: "Vulcain 2'de gaz üreteci egzozu ayrı borulardan dışarı atılır; Vulcain 1'den farklı olarak.", en: "On Vulcain 2 the gas-generator exhaust is dumped through separate pipes, unlike on Vulcain 1." } }
    ],
    frame: { center: [0, 1.8, 0], radius: 3.2 },
    human: [2.0, 0.6]
  },
  {
    id: "eap",
    model: "eap",
    name: { tr: "EAP Katı Yakıtlı İtici", en: "EAP Solid Rocket Booster" },
    short: { tr: "Kalkış itkisinin %90'ı", en: "90% of liftoff thrust" },
    summary: {
      tr: "Ariane 5'in iki yan iticisi, kalkış itkisinin yaklaşık %90'ını sağlardı. Her biri 238 ton katı yakıt taşırdı. Yakıt, Fransız Guyanası'ndaki Kourou üssünde üç blok halinde dökülürdü. Yaklaşık 130 saniye yandıktan sonra ayrılıp okyanusa düşerlerdi.",
      en: "Ariane 5's two side boosters provided about 90% of the thrust at liftoff. Each carried 238 tonnes of solid propellant, cast in three segments at the spaceport in Kourou, French Guiana. After about 130 seconds of burning they separated and fell into the ocean."
    },
    action: { tr: "Kesit görünümü", en: "Cutaway view" },
    specs: [
      ["height", "31,6 m", "31.6 m"],
      ["diameter", "3,05 m", "3.05 m"],
      ["thrust", "≈ 7.000 kN (en yüksek)", "≈ 7,000 kN (peak)"],
      ["burn", "≈ 130 s"],
      ["propellant", "HTPB / amonyum perklorat / alüminyum", "HTPB / ammonium perchlorate / aluminium"],
      ["mass", "≈ 278 t (dolu)", "≈ 278 t (fuelled)"]
    ],
    hotspots: [
      { pos: [0, 30.4, 0.9], label: { tr: "Burun konisi", en: "Nose cone" }, text: { tr: "Ön bağlantı noktası buradadır; itki ana aşamaya buradan aktarılır.", en: "The forward attachment point is here; it transfers thrust to the core stage." } },
      { pos: [0, 24.5, 0.6], inside: true, label: { tr: "Yıldız kesitli üst blok", en: "Star-shaped upper segment" }, text: { tr: "Yıldız biçimli delik ilk saniyelerde geniş bir yanma yüzeyi ve yüksek itki sağlar.", en: "The star-shaped bore gives a large burning surface and high thrust in the first seconds." } },
      { pos: [0, 16.0, 1.2], inside: true, label: { tr: "Katı yakıt", en: "Solid propellant" }, text: { tr: "Kauçuk benzeri bir bağlayıcı, oksitleyici ve alüminyum tozunun karışımı. Bir kez tutuşunca durdurulamaz.", en: "A mix of rubbery binder, oxidiser and aluminium powder. Once lit, it cannot be stopped." } },
      { pos: [0, 11.9, 1.55], label: { tr: "Blok bağlantısı", en: "Segment joint" }, text: { tr: "Üç blok çelik gövde halkalarıyla birleştirilir.", en: "The three segments are joined with steel casing rings." } },
      { pos: [0, 1.2, 1.3], label: { tr: "Yönlendirilebilir nozul", en: "Steerable nozzle" }, text: { tr: "Esnek bir mafsal sayesinde 6°'ye kadar eğilir.", en: "A flexible joint lets it tilt by up to 6°." } }
    ],
    frame: { center: [0, 15.8, 0], radius: 19 },
    human: [3.0, 0.5]
  }
];
