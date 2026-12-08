import type { Component } from "./types";

/* Falcon 9 / Crew Dragon parçaları. Koordinatlar metre; src/rocket3d/parts/models2.tsx ile aynı eksende.
   Falcon 9 / Crew Dragon components. Coordinates in metres, same frame as src/rocket3d/parts/models2.tsx. */
export const falcon9Components: Component[] = [
  {
    id: "dragon",
    model: "dragon",
    name: { tr: "Crew Dragon", en: "Crew Dragon" },
    short: { tr: "Mürettebat kapsülü", en: "Crew capsule" },
    summary: {
      tr: "SpaceX'in yeniden kullanılabilir mürettebat kapsülü. 2020'de Demo-2 ile ABD topraklarından dokuz yıl aradan sonra ilk insanlı uçuşu yaptı. Kaçış kulesi yoktur: acil durumda gövdeye gömülü sekiz SuperDraco motoru kapsülü roketten uzaklaştırır. Burun kapağı yörüngede açılır ve altındaki kenetlenme adaptörü istasyona otomatik olarak yanaşır.",
      en: "SpaceX's reusable crew capsule. In 2020, Demo-2 flew the first crewed launch from US soil in nine years. It has no escape tower: in an emergency, eight SuperDraco engines built into the walls push the capsule away from the rocket. The nose cone swings open in orbit and the docking adapter beneath it docks with the station automatically."
    },
    action: { tr: "Burnu aç, içini göster", en: "Open the nose, show the cabin" },
    specs: [
      ["height", "8,1 m (gövde dahil)", "8.1 m (with trunk)"],
      ["diameter", "4 m"],
      ["crew", "4 (en fazla 7 tasarımı)", "4 (designed for up to 7)"],
      ["volume", "9,3 m³", "9.3 m³"],
      ["mass", "≈ 12 t (kalkışta)", "≈ 12 t (at launch)"],
      ["maker", "SpaceX"]
    ],
    hotspots: [
      { pos: [0, 6.6, 0.4], label: { tr: "Burun kapağı", en: "Nose cone" }, text: { tr: "Yükseliş ve dönüşte kenetlenme sistemini korur; yörüngede menteşesinden açılır.", en: "Protects the docking system during ascent and re-entry; it hinges open in orbit." } },
      { pos: [0, 3.75, 1.9], label: { tr: "SuperDraco motorları", en: "SuperDraco engines" }, text: { tr: "Dört çift halinde sekiz motor; 3D yazıcıyla üretilmiş yanma odaları. Fırlatma iptalinde kapsülü yarım kilometreden uzağa taşıyabilir.", en: "Eight engines in four pairs, with 3D-printed combustion chambers. In an abort they can carry the capsule more than half a kilometre away." } },
      { pos: [0, 4.9, 1.75], label: { tr: "Pencereler", en: "Windows" }, text: { tr: "Dört pencere; Inspiration4 için burnun yerine büyük bir cam kubbe takılmıştı.", en: "Four windows. For Inspiration4 the docking port was swapped for a large glass cupola." } },
      { pos: [0, 2.95, 2.05], label: { tr: "Isı kalkanı", en: "Heat shield" }, text: { tr: "PICA-X ablatif kalkanı; dönüşte yaklaşık 1600 °C'ye dayanır.", en: "A PICA-X ablative shield that withstands about 1,600 °C during re-entry." } },
      { pos: [1.3, 1.4, 1.3], label: { tr: "Gövde (trunk)", en: "Trunk" }, text: { tr: "Bir yüzü güneş panelleri, diğer yüzü radyatörlerle kaplı. Kargo taşıyabilir; dönüşten önce atılıp atmosferde yanar.", en: "One side is covered with solar cells and the other with radiators. It can carry cargo and is jettisoned to burn up before re-entry." } },
      { pos: [0, 3.9, 0.3], inside: true, label: { tr: "Dört koltuk", en: "Four seats" }, text: { tr: "Her astronot için kişiye özel kalıplanmış koltuklar; SpaceX uzay giysisi doğrudan koltuğa bağlanır.", en: "Seats custom-moulded for each astronaut; the SpaceX suit plugs straight into the seat." } },
      { pos: [0, 4.6, 0.95], inside: true, label: { tr: "Dokunmatik ekranlar", en: "Touchscreens" }, text: { tr: "Uçuş tamamen otomatiktir; mürettebat üç büyük ekrandan izler, gerekirse elle kumanda eder.", en: "Flight is fully automatic. The crew monitors it on three large screens and can take manual control if needed." } }
    ],
    frame: { center: [0, 3.4, 0], radius: 6.5 },
    actionFrame: { center: [0, 4.4, 0], radius: 5.5 },
    human: [3.6, 0.8]
  },
  {
    id: "f9-aft",
    model: "f9-aft",
    name: { tr: "Octaweb ve İniş Bacakları", en: "Octaweb and Landing Legs" },
    short: { tr: "Birinci aşama tabanı", en: "First-stage base" },
    summary: {
      tr: "Falcon 9'un dokuz Merlin motoru, sekizi çevrede biri ortada olacak şekilde 'Octaweb' adlı yapıya yerleşir. Dönüşte ortadaki motor tek başına çalışarak iniş yanmasını yapar. Dört karbon fiber bacak yükseliş boyunca gövdeye katlıdır; inişten saniyeler önce helyumla açılır.",
      en: "Falcon 9's nine Merlin engines sit in a structure called the Octaweb, eight in a ring around one in the centre. On the way back the centre engine fires alone for the landing burn. Four carbon-fibre legs stay folded against the body during ascent and swing open on helium pressure seconds before touchdown."
    },
    action: { tr: "Bacakları aç", en: "Deploy the legs" },
    specs: [
      ["engines", "9 × Merlin 1D"],
      ["thrust", "7.607 kN (deniz seviyesi)", "7,607 kN (sea level)"],
      ["diameter", "3,7 m (gövde) · ≈ 18 m (bacaklar açık)", "3.7 m (body) · ≈ 18 m (legs deployed)"],
      ["propellant", "RP-1 / sıvı oksijen", "RP-1 / liquid oxygen"]
    ],
    hotspots: [
      { pos: [0, 0.6, 0.4], label: { tr: "Orta motor", en: "Centre engine" }, text: { tr: "İniş yanmasını yapan motor. Kısılabilmesi sayesinde roket boş tankla havada asılı kalmadan, tam doğru anda sıfır hıza iner ('hoverslam').", en: "The engine that performs the landing burn. A nearly empty stage can't hover even at minimum throttle, so it times the burn to reach zero speed exactly at the ground: the \"hoverslam\"." } },
      { pos: [1.2, 0.6, 0.9], label: { tr: "Octaweb", en: "Octaweb" }, text: { tr: "Sekiz motor çevrede, biri ortada. Bir motor yolda kapansa bile görev sürebilir; 2012'de CRS-1'de bu yaşandı.", en: "Eight engines in a ring around a centre engine. The mission can continue even if one shuts down in flight, as happened on CRS-1 in 2012." } },
      { pos: [1.4, 6.5, 1.4], label: { tr: "İniş bacakları", en: "Landing legs" }, text: { tr: "Karbon fiber ve alüminyum bal peteğinden. Yükselişte gövdeye katlıdır; açılınca 18 m genişliğe ulaşır.", en: "Made of carbon fibre and aluminium honeycomb. They fold against the body during ascent and span 18 m when deployed." } },
      { pos: [0, 2.0, 1.85], label: { tr: "Kurum izi", en: "Soot" }, text: { tr: "Yeniden kullanılan iticiler her uçuşta biraz daha kararır; bazı iticiler 25'ten fazla uçtu.", en: "Reused boosters grow a little darker with every flight; some have flown more than 25 times." } }
    ],
    frame: { center: [0, 4.8, 0], radius: 9 },
    actionFrame: { center: [0, 3.5, 0], radius: 13 },
    human: [3.2, 2.6]
  },
  {
    id: "merlin",
    model: "merlin",
    name: { tr: "Merlin 1D Motoru", en: "Merlin 1D Engine" },
    short: { tr: "Falcon 9'un kalbi", en: "Falcon 9's workhorse" },
    summary: {
      tr: "SpaceX'in kendi geliştirdiği gaz üreteçli kerosen/sıvı oksijen motoru. Dünyanın en çok uçmuş roket motorlarından biridir. Kısılabilir ve yeniden ateşlenebilir olması iniş yanmalarını mümkün kılar. Ateşleme için yeşil alev veren TEA-TEB kimyasalı kullanılır.",
      en: "A gas-generator kerosene/liquid-oxygen engine developed in-house by SpaceX, and one of the most-flown rocket engines in the world. Throttling and restarts make the landing burns possible. It lights with TEA-TEB, a chemical that burns with a green flash."
    },
    specs: [
      ["thrust", "≈ 845 kN (deniz seviyesi)", "≈ 845 kN (sea level)"],
      ["height", "≈ 2,5 m", "≈ 2.5 m"],
      ["mass", "≈ 470 kg"],
      ["propellant", "RP-1 / sıvı oksijen", "RP-1 / liquid oxygen"],
      ["maker", "SpaceX"]
    ],
    hotspots: [
      { pos: [0, 0.4, 0.42], label: { tr: "Nozul", en: "Nozzle" }, text: { tr: "Yakıtla soğutulan nozul. İkinci aşamadaki vakum versiyonunun nozulu çok daha büyüktür.", en: "A fuel-cooled nozzle. The vacuum version on the second stage has a far larger one." } },
      { pos: [0.48, 1.85, 0.15], label: { tr: "Turbopompa", en: "Turbopump" }, text: { tr: "Tek şaftlı pompa saniyede yaklaşık 300 kg yakıt ve oksitleyici basar.", en: "A single-shaft pump that delivers about 300 kg of fuel and oxidiser per second." } },
      { pos: [0.48, 0.6, 0.25], label: { tr: "Gaz üreteci egzozu", en: "Gas-generator exhaust" }, text: { tr: "Pompayı çeviren türbinin egzozu ayrı bir borudan atılır; Falcon 9 fırlatmalarında görülen koyu duman çizgisi budur.", en: "Exhaust from the turbine that drives the pump is dumped through a separate pipe: the dark smoke streak visible during Falcon 9 launches." } },
      { pos: [-0.3, 2.15, 0.12], label: { tr: "TEA-TEB ateşleyici", en: "TEA-TEB igniter" }, text: { tr: "Havayla temas edince kendiliğinden tutuşan karışım; motor yeniden çalıştırılırken yeşil bir parlama görülür.", en: "A mixture that ignites on contact with air; a green flash appears every time the engine restarts." } },
      { pos: [0.25, 2.1, 0.25], label: { tr: "Yönlendirme (gimbal)", en: "Gimbal" }, text: { tr: "Hidrolik eyleyiciler motoru birkaç derece eğerek roketi yönlendirir.", en: "Hydraulic actuators tilt the engine a few degrees to steer the rocket." } }
    ],
    frame: { center: [0, 1.25, 0], radius: 2.3 },
    human: [1.5, 0.6]
  }
];
