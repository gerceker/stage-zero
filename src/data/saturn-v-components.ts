import type { Component } from "./types";

/* Saturn V / Apollo parçaları — yakından inceleme bölümü.
   Hotspot koordinatları metre cinsinden, src/rocket3d/parts içindeki modellerle aynı eksende.
   Saturn V / Apollo components — the up-close section.
   Hotspot coordinates are in metres, in the same frame as the models in src/rocket3d/parts. */
export const saturnVComponents: Component[] = [
  {
    id: "stack",
    model: "stack",
    name: { tr: "Apollo Uzay Aracı Yığını", en: "Apollo Spacecraft Stack" },
    short: { tr: "Roketin tepesi", en: "Top of the rocket" },
    summary: {
      tr: "Saturn V'in tepesinde, Ay'a giden her şey üst üste dururdu: kaçış kulesi, Komuta Modülü, Servis Modülü ve konik adaptörün (SLA) içinde bacakları katlanmış Ay Modülü. Dünya yörüngesinden çıktıktan sonra CSM ayrılır, SLA'nın dört paneli çiçek gibi açılır ve Ay Modülü ortaya çıkardı.",
      en: "Everything bound for the Moon sat stacked on top of the Saturn V: the escape tower, the Command Module, the Service Module and, inside the conical adapter (SLA), the Lunar Module with its legs folded. After leaving Earth orbit the CSM separated, the SLA's four panels opened like petals and the Lunar Module was revealed."
    },
    action: { tr: "SLA panellerini aç", en: "Open the SLA panels" },
    specs: [
      ["height", "≈ 25 m (kaçış kulesi dahil)", "≈ 25 m (incl. escape tower)"],
      ["diameter", "6,6 m (SLA tabanı)", "6.6 m (SLA base)"],
      ["mass", "≈ 45 t (Ay'a giden)", "≈ 45 t (sent to the Moon)"],
      ["maker", "North American Rockwell, Grumman"]
    ],
    hotspots: [
      { pos: [0, 21.2, 0.45], follow: "les", label: { tr: "Kaçış kulesi (LES)", en: "Launch Escape System" }, text: { tr: "Kalkışta bir sorun olursa Komuta Modülünü saniyeler içinde roketten uzağa çekecek katı yakıtlı roket.", en: "A solid rocket that would pull the Command Module clear of a failing booster within seconds." } },
      { pos: [0, 14.4, 1.45], follow: "les", label: { tr: "Koruyucu kılıf (BPC)", en: "Boost protective cover" }, text: { tr: "Komuta Modülünü yükseliş sırasındaki ısınmadan ve kaçış motorunun egzozundan koruyan kılıf; kuleyle birlikte atılırdı.", en: "A shroud protecting the Command Module from ascent heating and escape-motor exhaust; jettisoned with the tower." } },
      { pos: [0, 10.6, 1.98], follow: "csm", label: { tr: "Servis Modülü", en: "Service Module" }, text: { tr: "Güç, oksijen, su ve ana motor — Komuta Modülünün yaşam desteği.", en: "Power, oxygen, water and the main engine — the Command Module's life support." } },
      { pos: [0, 4.4, 2.6], label: { tr: "SLA adaptörü", en: "Spacecraft–LM Adapter" }, text: { tr: "Alüminyum bal peteği panellerden yapılmış 8,5 m'lik koni. Dört panel menteşelerinden açılıp uzaya fırlatılırdı.", en: "An 8.5 m cone of aluminium honeycomb panels. The four panels swung open on hinges and were cast off into space." } },
      { pos: [0, 3.0, 1.9], inside: true, label: { tr: "Ay Modülü (katlı)", en: "Lunar Module (stowed)" }, text: { tr: "Bacakları katlanmış halde, tepesi yukarı bakacak şekilde dururdu. CSM dönüp tepesindeki kapağa kenetlenerek onu çekip çıkarırdı.", en: "Stowed upright with its legs folded. The CSM turned around, docked with the hatch on top and pulled it free." } }
    ],
    frame: { center: [0, 12.2, 0], radius: 14 },
    human: [5, 0]
  },
  {
    id: "cm",
    model: "cm",
    name: { tr: "Komuta Modülü", en: "Command Module" },
    short: { tr: "Mürettebatın evi", en: "The crew's home" },
    summary: {
      tr: "Üç astronotun kalkıştan dönüşe kadar yaşadığı, bir otomobilin iç hacmi kadar küçük konik kapsül. Görev sonunda Dünya'ya dönen tek parçaydı; tabanındaki ablatif ısı kalkanı ~2 700 °C'lik atmosfer girişine dayanırdı.",
      en: "The conical capsule, about as roomy as a car interior, where three astronauts lived from launch to splashdown. It was the only part to return to Earth; the ablative heat shield on its base withstood re-entry at around 2,700 °C."
    },
    action: { tr: "İçini göster", en: "Show the interior" },
    specs: [
      ["height", "3,2 m", "3.2 m"],
      ["diameter", "3,9 m", "3.9 m"],
      ["mass", "≈ 5,6 t", "≈ 5.6 t"],
      ["volume", "6,2 m³", "6.2 m³"],
      ["crew", "3 astronot", "3 astronauts"],
      ["maker", "North American Rockwell"]
    ],
    hotspots: [
      { pos: [0, 3.85, 0], label: { tr: "Kenetlenme probu", en: "Docking probe" }, text: { tr: "Ay Modülünün tepesindeki huniye (drogue) girerek iki aracı birbirine kilitleyen mekanizma. Kenetlendikten sonra sökülür ve geçit açılırdı.", en: "Slid into the drogue on top of the Lunar Module to latch the two craft together. Once docked it was removed to open the tunnel." } },
      { pos: [0.33, 2.55, 0.68], label: { tr: "Buluşma pencereleri", en: "Rendezvous windows" }, text: { tr: "İleriye bakan iki pencere; kenetlenme sırasında pilotun hedefi görmesini sağlardı.", en: "Two forward-facing windows that let the pilot see the target during docking." } },
      { pos: [0, 1.45, 1.42], label: { tr: "Yan kapak", en: "Side hatch" }, text: { tr: "Apollo 1 yangınından sonra saniyeler içinde dışa açılabilecek şekilde yeniden tasarlandı.", en: "Redesigned after the Apollo 1 fire so that it could be opened outward within seconds." } },
      { pos: [-0.38, 2.95, 0.38], label: { tr: "Paraşüt bölmesi", en: "Parachute compartment" }, text: { tr: "Üç ana paraşüt; okyanusa iniş hızını ~35 km/sa'e düşürürdü.", en: "Three main parachutes that slowed splashdown to about 35 km/h." } },
      { pos: [0, -0.1, 1.85], label: { tr: "Isı kalkanı", en: "Heat shield" }, text: { tr: "Yanarak eriyip ısıyı uzaklaştıran ablatif reçine bal peteği. Ay dönüşünde araç saatte ~40 000 km hızla atmosfere girerdi.", en: "An ablative resin honeycomb that charred away to carry heat off. Returning from the Moon, the capsule hit the atmosphere at about 40,000 km/h." } },
      { pos: [0, 1.0, 0.2], inside: true, label: { tr: "Koltuklar", en: "Crew couches" }, text: { tr: "Komutan solda, Komuta Modülü pilotu ortada, Ay Modülü pilotu sağda otururdu. Orta koltuk sökülüp yer açılabilirdi.", en: "The commander sat on the left, the CM pilot in the middle and the LM pilot on the right. The centre couch could be folded away for room." } },
      { pos: [0, 2.0, 0.55], inside: true, label: { tr: "Ana gösterge paneli", en: "Main display console" }, text: { tr: "Yüzlerce anahtar ve gösterge; ortasında Apollo Rehberlik Bilgisayarı'nın (AGC) DSKY klavyesi.", en: "Hundreds of switches and gauges, with the DSKY keyboard of the Apollo Guidance Computer in the middle." } }
    ],
    frame: { center: [0, 1.7, 0], radius: 2.7 },
    human: [2.8, 0],
    floor: -0.25
  },
  {
    id: "sm",
    model: "sm",
    name: { tr: "Servis Modülü", en: "Service Module" },
    short: { tr: "Güç ve itki", en: "Power & propulsion" },
    summary: {
      tr: "Komuta Modülünün arkasındaki silindir; elektrik, oksijen, su ve ana motoru taşırdı. Altı bölmeye ayrılmış iç hacminde yakıt tankları ve yakıt hücreleri bulunurdu. Apollo 13'te bu modüldeki bir oksijen tankı patladı.",
      en: "The cylinder behind the Command Module, carrying electricity, oxygen, water and the main engine. Its interior was divided into six sectors holding propellant tanks and fuel cells. On Apollo 13 an oxygen tank in this module exploded."
    },
    action: { tr: "İçini göster", en: "Show the interior" },
    specs: [
      ["height", "7,5 m (motor dahil)", "7.5 m (incl. engine)"],
      ["diameter", "3,9 m", "3.9 m"],
      ["mass", "≈ 24,5 t dolu", "≈ 24.5 t fuelled"],
      ["engines", "AJ10-137 (SPS)", "AJ10-137 (SPS)"],
      ["thrust", "≈ 91 kN", "≈ 91 kN"],
      ["propellant", "Aerozine 50 / N₂O₄ (kendiliğinden tutuşan)", "Aerozine 50 / N₂O₄ (hypergolic)"],
      ["power", "3 yakıt hücresi, ≈ 1,4 kW her biri", "3 fuel cells, ≈ 1.4 kW each"]
    ],
    hotspots: [
      { pos: [0, -1.7, 1.0], label: { tr: "SPS ana motoru", en: "SPS main engine" }, text: { tr: "Ay yörüngesine giriş ve dönüş yakışlarını yapan motor. Basit ve güvenilir olsun diye pompasız, kendiliğinden tutuşan yakıtla çalışırdı.", en: "Performed the burns into and out of lunar orbit. Pump-free and hypergolic so it would be simple and reliable." } },
      { pos: [2.25, 3.3, 0], label: { tr: "RCS iticileri", en: "RCS thruster quad" }, text: { tr: "Dört grupta 16 küçük itici; aracın yönünü ve küçük manevralarını sağlardı.", en: "Sixteen small thrusters in four quads for attitude control and small manoeuvres." } },
      { pos: [-3.0, -0.8, 0], label: { tr: "Yüksek kazançlı anten", en: "High-gain antenna" }, text: { tr: "Dört çanaklı S-bant anteni; Ay'dan canlı TV yayınını ve telemetriyi Dünya'ya taşırdı.", en: "The four-dish S-band antenna that carried live TV and telemetry from the Moon to Earth." } },
      { pos: [0.4, 2.0, 1.95], label: { tr: "Radyatörler", en: "Radiators" }, text: { tr: "Yakıt hücrelerinin ve elektroniğin ısısını uzaya yayan beyaz paneller.", en: "White panels that radiated heat from the fuel cells and electronics into space." } },
      { pos: [-0.22, 1.8, 1.23], inside: true, label: { tr: "Yakıt tankları", en: "Propellant tanks" }, text: { tr: "Dört büyük tank: iki yakıt (Aerozine 50), iki oksitleyici (N₂O₄). Toplam ≈ 18,4 ton.", en: "Four big tanks: two of fuel (Aerozine 50) and two of oxidiser (N₂O₄), about 18.4 tonnes in all." } },
      { pos: [0.65, 3.4, -1.13], inside: true, label: { tr: "Yakıt hücreleri", en: "Fuel cells" }, text: { tr: "Hidrojen ve oksijeni birleştirerek elektrik üretirdi; yan ürün olarak ekibin içme suyu çıkardı.", en: "Combined hydrogen and oxygen to make electricity — and, as a by-product, the crew's drinking water." } },
      { pos: [0.96, 2.0, -0.8], inside: true, label: { tr: "Oksijen tankları", en: "Oxygen tanks" }, text: { tr: "Apollo 13'te 2 numaralı tank, hasarlı bir kablonun kıvılcımıyla patladı ve görev bir hayatta kalma mücadelesine dönüştü.", en: "On Apollo 13, tank no. 2 exploded after a spark from damaged wiring, turning the mission into a fight for survival." } },
      { pos: [0, 3.1, 0], inside: true, label: { tr: "Helyum tankları", en: "Helium tanks" }, text: { tr: "Pompa yerine yakıtı basınçla motora iten helyum.", en: "Pressurised helium that pushed propellant to the engine instead of a pump." } }
    ],
    frame: { center: [0, 0.8, 0], radius: 4.3 },
    human: [3.2, 1.2],
    floor: -2.85
  },
  {
    id: "lm",
    model: "lm",
    name: { tr: "Ay Modülü", en: "Lunar Module" },
    short: { tr: "Ay'a inen araç", en: "The lander" },
    summary: {
      tr: "Yalnızca uzay boşluğunda uçmak için tasarlanmış ilk insanlı araç. İki aşamadan oluşurdu: altın folyoyla kaplı iniş aşaması iniş motorunu ve bacakları taşır, Ay'da kalırdı; üstteki kalkış aşaması iki astronotu yörüngede bekleyen CSM'ye geri götürürdü. Duvarları bazı yerlerde birkaç kat alüminyum folyo kalınlığındaydı.",
      en: "The first crewed vehicle designed to fly only in the vacuum of space. It had two stages: the gold-foil-wrapped descent stage carried the landing engine and legs and stayed on the Moon, while the ascent stage on top flew the two astronauts back to the waiting CSM. In places its walls were only a few layers of aluminium foil thick."
    },
    action: { tr: "Ay'dan kalkış", en: "Lunar liftoff" },
    specs: [
      ["height", "7,0 m", "7.0 m"],
      ["width", "9,4 m (bacaklar açık)", "9.4 m (legs deployed)"],
      ["mass", "≈ 15 t", "≈ 15 t"],
      ["crew", "2 astronot", "2 astronauts"],
      ["engines", "İniş: 45 kN (kısılabilir) · Kalkış: 16 kN", "Descent: 45 kN (throttleable) · Ascent: 16 kN"],
      ["maker", "Grumman"]
    ],
    hotspots: [
      { pos: [0, 4.25, 1.45], follow: "lm-ascent", label: { tr: "Kalkış aşaması", en: "Ascent stage" }, text: { tr: "Mürettebat kabini. Ağırlıktan tasarruf için koltuk yoktu; astronotlar ayakta, kayışlarla bağlı uçardı.", en: "The crew cabin. To save weight there were no seats — the astronauts flew standing up, held by harnesses." } },
      { pos: [0.6, 4.55, 1.55], follow: "lm-ascent", label: { tr: "Üçgen pencereler", en: "Triangular windows" }, text: { tr: "Aşağıya ve ileriye bakan küçük pencereler; iniş bölgesini görmek için tasarlandı.", en: "Small windows angled forward and down to give a view of the landing site." } },
      { pos: [0, 3.15, 1.7], label: { tr: "Ön kapak ve sahanlık", en: "Forward hatch & porch" }, text: { tr: "Armstrong bu kapaktan sürünerek çıktı ve sahanlıktan merdivene geçti.", en: "Armstrong crawled out of this hatch and onto the porch before climbing down the ladder." } },
      { pos: [0, 1.5, 3.25], label: { tr: "Merdiven", en: "Ladder" }, text: { tr: "Ön bacağa monte edilmiş dokuz basamak. Son basamak ile ayak tabanı arasında ~1 m boşluk vardı.", en: "Nine rungs on the front leg. The last rung was about a metre above the footpad." } },
      { pos: [2.0, 1.85, 0.85], label: { tr: "İniş aşaması", en: "Descent stage" }, text: { tr: "Altın renkli katmanlar Kapton ve Mylar ısı yalıtımıdır. Ay'da fırlatma rampası görevi görür ve orada kalırdı.", en: "The gold layers are Kapton and Mylar thermal insulation. It served as the launch pad on the Moon and stayed behind." } },
      { pos: [0, 0.55, 0.85], label: { tr: "İniş motoru", en: "Descent engine" }, text: { tr: "Gücü %10 ile %100 arasında ayarlanabilen ilk büyük roket motorlarından biri; yavaşça süzülerek inmek için şarttı.", en: "One of the first large throttleable rocket engines (10–100 %), essential for a gentle, hovering touchdown." } },
      { pos: [4.0, 0.15, 0], label: { tr: "Ayak ve temas sondası", en: "Footpad & contact probe" }, text: { tr: "1,7 m'lik sonda yüzeye değince kabinde \"Contact light\" yanar ve motor kapatılırdı.", en: "When the 1.7 m probe touched the surface the \"Contact light\" came on and the engine was shut down." } },
      { pos: [0.6, 5.35, 1.1], follow: "lm-ascent", label: { tr: "Buluşma radarı", en: "Rendezvous radar" }, text: { tr: "Kalkıştan sonra yörüngedeki CSM'yi bulup ona yaklaşmak için kullanılırdı.", en: "Used after liftoff to find and close in on the CSM in orbit." } },
      { pos: [0, 5.6, 0], follow: "lm-ascent", label: { tr: "Kenetlenme geçidi", en: "Docking tunnel" }, text: { tr: "CSM'nin probunun girdiği huni; astronotlar bu tünelden iki araç arasında geçerdi.", en: "The drogue that received the CSM's probe; the astronauts crawled through this tunnel between the two craft." } }
    ],
    frame: { center: [0, 2.6, 0], radius: 5.2 },
    actionFrame: { center: [0, 4.0, 0], radius: 6.0 },
    human: [2.6, 2.6]
  },
  {
    id: "f1",
    model: "f1",
    name: { tr: "F-1 Motoru", en: "F-1 Engine" },
    short: { tr: "1. aşamanın kalbi", en: "Heart of stage 1" },
    summary: {
      tr: "Bugüne dek uçmuş en güçlü tek yanma odalı sıvı yakıtlı roket motoru. Beş F-1, kalkışta saniyede ~13 ton yakıt yakıyordu. Turbopompası tek başına ~41 MW (≈ 55 000 beygir) güç üretirdi.",
      en: "The most powerful single-chamber liquid-fuelled rocket engine ever flown. Five F-1s burned about 13 tonnes of propellant per second at liftoff. Its turbopump alone produced about 41 MW (≈ 55,000 hp)."
    },
    specs: [
      ["height", "5,8 m", "5.8 m"],
      ["diameter", "3,7 m (lüle çıkışı)", "3.7 m (nozzle exit)"],
      ["mass", "≈ 8,4 t", "≈ 8.4 t"],
      ["thrust", "≈ 6 770 kN (deniz seviyesi)", "≈ 6,770 kN (sea level)"],
      ["propellant", "RP-1 / sıvı oksijen", "RP-1 / liquid oxygen"],
      ["maker", "Rocketdyne"]
    ],
    hotspots: [
      { pos: [1.15, 4.4, 0.45], label: { tr: "Turbopompa", en: "Turbopump" }, text: { tr: "Saniyede ~2,6 ton yakıt ve oksijeni yanma odasına basardı. Isı değiştiricisi tanklara basınç gazı da sağlardı.", en: "Forced about 2.6 tonnes of fuel and oxygen per second into the chamber. Its heat exchanger also provided tank-pressurising gas." } },
      { pos: [0, 3.45, 0.95], label: { tr: "Yanma odası ve borular", en: "Thrust chamber tubes" }, text: { tr: "Odanın duvarı 178 ince borudan oluşur; içinden geçen yakıt duvarı soğuturdu (rejeneratif soğutma).", en: "The chamber wall is made of 178 thin tubes; fuel flowing through them kept the wall cool (regenerative cooling)." } },
      { pos: [1.4, 2.3, 0.1], label: { tr: "Egzoz manifoldu", en: "Exhaust manifold" }, text: { tr: "Gaz jeneratörünün sıcak egzozunu toplayıp lüle uzantısının iç duvarına film soğutma olarak yayardı.", en: "Collected the gas generator's exhaust and spread it along the nozzle extension as a cooling film." } },
      { pos: [0, 1.0, 1.75], label: { tr: "Lüle uzantısı", en: "Nozzle extension" }, text: { tr: "Daha serin gazla korunan alt kısım; F-1 alevinin dibindeki koyu bant bu soğutma gazıdır.", en: "The lower section, shielded by cooler gas — the dark band at the base of an F-1 plume is that film." } },
      { pos: [0, 5.75, 0.3], label: { tr: "Yalpa mafsalı", en: "Gimbal" }, text: { tr: "Dış dört motor ±6° dönebilerek roketi yönlendirirdi; merkezdeki sabitti.", en: "The four outer engines swivelled up to ±6° to steer the rocket; the centre one was fixed." } }
    ],
    frame: { center: [0.9, 2.9, 0], radius: 4.4 },
    human: [3.2, 0.8]
  },
  {
    id: "iu",
    model: "iu",
    name: { tr: "Alet Birimi", en: "Instrument Unit" },
    short: { tr: "Roketin beyni", en: "The rocket's brain" },
    summary: {
      tr: "S-IVB ile uzay aracı arasındaki 0,9 m'lik halka. İçindeki IBM bilgisayarı ve jiroskoplu platform, kalkıştan Ay'a geçiş yakışına kadar roketi kendi başına yönlendirirdi. Halkanın içi açık bırakılmıştı; cihazlar duvarlara dizilmişti.",
      en: "A 0.9 m ring between the S-IVB and the spacecraft. Its IBM computer and gyro-stabilised platform steered the rocket on their own from liftoff until the burn to the Moon. The ring was hollow, with the equipment mounted around its wall."
    },
    action: { tr: "Duvarı saydam yap", en: "Make the wall transparent" },
    specs: [
      ["height", "0,9 m", "0.9 m"],
      ["diameter", "6,6 m", "6.6 m"],
      ["mass", "≈ 2 t", "≈ 2 t"],
      ["role", "Rehberlik, navigasyon, kontrol, telemetri", "Guidance, navigation, control, telemetry"],
      ["maker", "IBM"]
    ],
    hotspots: [
      { pos: [0, 0.5, 2.95], label: { tr: "LVDC bilgisayarı", en: "LVDC computer" }, text: { tr: "Fırlatma Aracı Dijital Bilgisayarı: hata toleransı için üç kopya halinde çalışan devreler ve çoğunluk oylaması kullanırdı.", en: "The Launch Vehicle Digital Computer ran its logic in triplicate and used majority voting to tolerate faults." } },
      { pos: [2.95, 0.5, 0], label: { tr: "ST-124-M platformu", en: "ST-124-M platform" }, text: { tr: "Jiroskoplarla uzayda sabit tutulan ölçüm platformu; roketin yönünü ve ivmesini ölçerdi.", en: "A gyro-stabilised platform held fixed in space, measuring the rocket's attitude and acceleration." } },
      { pos: [-2.75, 0.5, -1.0], label: { tr: "Bataryalar", en: "Batteries" }, text: { tr: "Gümüş-çinko bataryalar; birim yalnızca birkaç saat çalışacak şekilde tasarlandı.", en: "Silver-zinc batteries — the unit only had to work for a few hours." } },
      { pos: [-1.5, 0.5, 2.55], label: { tr: "Soğutma panelleri", en: "Cold plates" }, text: { tr: "İçinden metanol-su karışımı geçen paneller elektroniği soğuturdu.", en: "Panels carrying a methanol-water coolant kept the electronics cool." } },
      { pos: [1.5, 0.5, -2.55], label: { tr: "Telemetri", en: "Telemetry" }, text: { tr: "Roketin binlerce ölçümünü yer istasyonlarına gönderen vericiler.", en: "Transmitters that sent thousands of measurements to ground stations." } }
    ],
    frame: { center: [0, 0.45, 0], radius: 4.4 },
    human: [4.0, 0]
  }
];
