import type { Component } from "./types";

/* Soyuz parçaları. Koordinatlar metre; src/rocket3d/parts/models2.tsx ile aynı eksende.
   Soyuz components. Coordinates in metres, same frame as src/rocket3d/parts/models2.tsx. */
export const soyuzComponents: Component[] = [
  {
    id: "soyuz-ms",
    model: "soyuz-sc",
    name: { tr: "Soyuz MS Uzay Aracı", en: "Soyuz MS Spacecraft" },
    short: { tr: "Üç modüllü kapsül", en: "Three-module spacecraft" },
    summary: {
      tr: "1967'den beri uçan Soyuz uzay aracının en yeni sürümü. Üç bölümden oluşur. Ortadaki çan biçimli iniş modülü kalkışta ve dönüşte üç kozmonotu taşır ve Dünya'ya dönen tek parçadır. Üstteki küresel yörünge modülü yaşam alanı ve hava kilidi işlevi görür. Alttaki servis modülünde motor, yakıt ve güneş panelleri bulunur.",
      en: "The latest version of the Soyuz spacecraft, which has flown since 1967. It has three sections. The bell-shaped descent module in the middle carries three cosmonauts at launch and landing, and is the only part that comes back to Earth. The spherical orbital module on top serves as living space and an airlock. The service module below holds the engine, propellant and solar arrays."
    },
    action: { tr: "Modülleri ayır, koltukları göster", en: "Separate the modules, show the seats" },
    specs: [
      ["length", "≈ 7,5 m", "≈ 7.5 m"],
      ["diameter", "2,7 m"],
      ["width", "10,7 m (güneş panelleri açık)", "10.7 m (solar arrays deployed)"],
      ["crew", "3"],
      ["mass", "≈ 7,1 t", "≈ 7.1 t"],
      ["maker", "RKK Energia"]
    ],
    hotspots: [
      { pos: [0, 6.95, 0.5], follow: "om", label: { tr: "Kenetlenme sondası", en: "Docking probe" }, text: { tr: "Kurs sistemiyle istasyona otomatik yanaşır; MS sürümünde daha hızlı yanaşma için yeni sistemler eklendi.", en: "Docks with the station automatically using the Kurs system. The MS version added new systems for faster rendezvous." } },
      { pos: [0, 5.7, 1.15], follow: "om", label: { tr: "Yörünge modülü", en: "Orbital module" }, text: { tr: "Yaşam alanı, tuvalet ve depo. Dönüşten önce atılır ve atmosferde yanar.", en: "Living space, toilet and storage. It is cast off before re-entry and burns up in the atmosphere." } },
      { pos: [0, 3.3, 1.02], follow: "dm", label: { tr: "İniş modülü", en: "Descent module" }, text: { tr: "Dönüşte paraşütle iner; yere bir metre kala yumuşak iniş roketleri ateşlenir.", en: "It descends under a parachute; soft-landing rockets fire one metre above the ground." } },
      { pos: [0, 2.8, 0.55], follow: "dm", inside: true, label: { tr: "Kazbek koltukları", en: "Kazbek seats" }, text: { tr: "Her kozmonot için vücut kalıbından üretilmiş astar. Amortisörlü koltuk sert inişin darbesini emer.", en: "Each cosmonaut gets a liner moulded to their body. Shock absorbers in the seat soak up the hard landing." } },
      { pos: [0, 0.7, 1.4], label: { tr: "Servis modülü", en: "Service module" }, text: { tr: "Ana motor, iticiler ve yakıt. Modüller ayrıldıktan sonra o da atmosferde yanar.", en: "The main engine, thrusters and propellant. It also burns up after the modules separate." } },
      { pos: [3.8, 1.6, 0.6], label: { tr: "Güneş panelleri", en: "Solar arrays" }, text: { tr: "İki kanat, toplam ≈ 10 m² alan. Soyuz'un bataryaları tek başına yalnızca birkaç gün yeter.", en: "Two wings with about 10 m² of cells in total. Soyuz's batteries alone would last only a few days." } }
    ],
    frame: { center: [0, 3.6, 0], radius: 7.5 },
    actionFrame: { center: [0, 4.4, 0], radius: 7.5 },
    human: [2.4, 2.2]
  },
  {
    id: "rd-107",
    model: "rd107",
    name: { tr: "RD-107A Motoru", en: "RD-107A Engine" },
    short: { tr: "Dört odalı yan itici motoru", en: "Four-chamber booster engine" },
    summary: {
      tr: "Valentin Glushko'nun tasarladığı ve 1957'deki Sputnik'ten beri neredeyse değişmeden uçan motor. Tek bir turbopompa dört yanma odasını besler. Yönlendirme için ana odalar yerine iki küçük vernier motoru oynatılır. Turbopompanın türbini hidrojen peroksitle döndürülür. Dört yan iticinin her birinde bir RD-107A bulunur.",
      en: "Designed by Valentin Glushko, it has flown almost unchanged since Sputnik in 1957. A single turbopump feeds four combustion chambers. Steering comes not from the main chambers but from two small vernier engines that swivel. The turbopump's turbine is driven by hydrogen peroxide. Each of the four boosters carries one RD-107A."
    },
    specs: [
      ["thrust", "≈ 1.020 kN (deniz seviyesi)", "≈ 1,020 kN (sea level)"],
      ["engines", "4 ana oda + 2 vernier", "4 main chambers + 2 verniers"],
      ["propellant", "Kerosen / sıvı oksijen", "Kerosene / liquid oxygen"],
      ["burn", "≈ 118 s"],
      ["maker", "NPO Energomash"]
    ],
    hotspots: [
      { pos: [0.4, 0.3, 0.78], label: { tr: "Dört yanma odası", en: "Four chambers" }, text: { tr: "1950'lerde büyük tek bir yanma odası kararsız yanıyordu; Glushko bu sorunu itkiyi dört küçük odaya bölerek çözdü.", en: "In the 1950s a single large chamber burned unstably; Glushko solved this by splitting the thrust across four smaller chambers." } },
      { pos: [1.15, 0.5, 0.15], label: { tr: "Vernier motoru", en: "Vernier engine" }, text: { tr: "Ana odalar sabittir; roketi bu küçük motorlar eğilerek yönlendirir.", en: "The main chambers are fixed; these small engines swivel to steer the rocket." } },
      { pos: [0, 2.15, 0.35], label: { tr: "Turbopompa", en: "Turbopump" }, text: { tr: "Dört odayı birden besleyen tek pompa.", en: "A single pump that feeds all four chambers." } },
      { pos: [0.1, 2.8, -0.05], label: { tr: "Hidrojen peroksit", en: "Hydrogen peroxide" }, text: { tr: "Katalizörle buhara ayrışarak türbini döndürür; eski ama son derece güvenilir bir yöntem.", en: "It breaks down into steam over a catalyst and spins the turbine: an old method, but an extremely reliable one." } }
    ],
    frame: { center: [0, 1.5, 0], radius: 2.8 },
    human: [2.1, 1.1]
  }
];
