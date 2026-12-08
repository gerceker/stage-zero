# StageZero

Roketlerin tarihini anlatan, Türkçe/İngilizce, etkileşimli site. React + TypeScript + Vite, animasyonlar için Motion (Framer Motion).

## Çalıştırma

```bash
npm install
npm run dev       # geliştirme sunucusu (http://localhost:5173)
npm run build     # dist/ klasörüne üretim derlemesi
npm run preview   # derlenmiş sürümü önizle
```

## Yapı

```
src/
  data/types.ts         veri tipleri
  data/registry.ts      ülkeler, kurumlar, kenar çubuğu listesi, ROCKETS kaydı
  data/saturn-v.ts      bir roketin tüm içeriği (tr/en); falcon-9.ts, soyuz.ts, ariane-5.ts aynı biçimde
  data/*-components.ts  "Parçaları Yakından İncele" bölümünün parçaları, özellikleri ve numaralı noktaları
  rocket/geometry.ts    aşamaları metre cinsinden dizme, alev/kamera hesapları
  rocket/Parts.tsx      SVG çizim parçaları (gövde, boyalar, motor çanları, kaçış kulesi)
  rocket3d/             3B uçuş sahnesi (Three.js / React Three Fiber): model, alev/duman shader'ları, Dünya, Ay, kamera
  rocket3d/parts/       parça görüntüleyici: prosedürel modeller (models.tsx: Saturn V, models2.tsx: Falcon 9 / Soyuz / Ariane 5), ortak malzemeler (kit.tsx), sahne (Parts3D.tsx)
  components/           Hero, StageExplorer, PartsExplorer, FlightProfile, Missions, Crew, Gallery, Sidebar…
  pages/RocketPage.tsx  bir roket sayfası
  strings.ts, i18n.tsx  arayüz metinleri ve dil bağlamı
public/assets/          fotoğraflar ve logolar (kaynak/lisans: public/assets/CREDITS.json)
```

## Yeni roket eklemek

1. `src/data/saturn-v.ts` dosyasını örnek alıp `src/data/<id>.ts` oluşturun.
2. `src/data/registry.ts` içinde `ROCKETS` kaydına ekleyin ve `ROCKET_INDEX` girdisini `ready: true` yapın.

Aşama gezgini ve uçuş simülasyonu, `vehicle.stages[].segments` (yükseklik `h`, çap `d`, üst çap `dTop`, ayrı düşen parça `part`), `engines` (motor çanları) ve `vehicle.flight` (olaylar, `drop` ile ayrılan parçalar) verisinden otomatik oluşur.

Ek alanlar:

- Segment: `color` (gövde rengi), `bands` (`[alt, üst, renk]` boya bantları), `decor` (`f9-legs`, `grid-fins`, `lattice`).
- Motorlar: `count` verilirse tek sayıda bir orta motor ve çevresinde bir halka, çift sayıda yalnızca halka çizilir (ör. Falcon 9 için 9).
- Aşama: `side: { count, offset, base? }` yan iticiler (yığın yüksekliğine eklenmez; Soyuz'un 4 iticisi, Ariane 5'in 2 EAP'ı). `count: 1` ve `shroud: true` olan aşama yükü saran bir kaportadır; 2B görünümde yarı saydam çizilir.
- Uçuş olayı: `active` birden çok aşama olabilir (`["blok-bvgd", "blok-a"]`).
- Görev: `type` (test, crewed, landing, station, cargo, satellite, science), `outcome` (success, partial, failure), `short` (zaman çizelgesindeki kısa ad), `imageCredit`, isteğe bağlı `serial`.
- Roket: `featuredMission` (ilk açılan görev), `launchCount` (listede yalnızca öne çıkanlar varsa gerçek fırlatma sayısı). `people` boşsa Mürettebat bölümü, `components` boşsa Parçalar bölümü gizlenir.

Parça gezgini `rocket.components` listesini kullanır. Her parça bir 3B model anahtarı (`model`, `src/rocket3d/parts/models.tsx` içindeki `MODELS`), kamera çerçevesi (`frame`, isteğe bağlı `actionFrame`), insan ölçeği figürünün yeri (`human`) ve numaralı noktalar (`hotspots`) içerir. Noktalarda `inside: true` olanlar yalnızca iç görünüm/eylem açıkken görünür. `follow` verilen noktalar, o isimdeki hareketli model grubuyla birlikte taşınır (ör. Ay Modülü kalkış aşaması).
