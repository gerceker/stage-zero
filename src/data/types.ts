export type Lang = "tr" | "en";
export type Loc = { tr: string; en: string };
export type LocOrStr = Loc | string;

/** Roket geometrisi metre cinsindendir. / Rocket geometry is in metres. */
export interface Segment {
  shape: "cyl" | "cone" | "tower" | "engines";
  h: number;
  d: number;
  dTop?: number;
  livery?: string;
  /** Ayrı düşebilen parça kimliği / id of a separately droppable part */
  part?: string;
  count?: number;
  bell?: number;
  /** Gövde rengi (varsayılan beyaz) / base body colour (default white) */
  color?: string;
  /** Renk bantları: [alttan başlangıç m, bitiş m, renk] / colour bands from the segment base, metres */
  bands?: [number, number, string][];
  /** Özel ayrıntı: "f9-legs" (iniş bacakları), "grid-fins", "lattice" (kafes ara bölüm) */
  decor?: string;
}

/** Aşamanın altına takılı motorlar (gövdeden aşağı sarkar). / Engines hanging below a stage's body. */
export interface EngineMount {
  /** Motorların takıldığı yükseklik (aşama tabanından) / mount height from stage base */
  at: number;
  xs: number[];
  bell: number;
  length: number;
  /** 3B'deki motor sayısı (tek → merkez + halka, çift → yalnız halka) / engine count in 3D */
  count?: number;
}

/** Yan iticiler: aşama, yığına paralel olarak çekirdeğin çevresine takılır.
    Strap-on boosters: the stage is mounted in parallel around the core. */
export interface SideMount {
  count: number;
  /** Ekseninin çekirdek eksenine uzaklığı (m) / distance from the core axis */
  offset: number;
  /** Taban yüksekliği (m) / base height */
  base?: number;
}

export interface Stage {
  id: string;
  name: LocOrStr;
  short: Loc;
  color: string;
  segments: Segment[];
  engines?: EngineMount;
  side?: SideMount;
  /** İçindekini örten kaporta: aşama gezgininde yarı saydam çizilir / a shroud drawn see-through in the stage explorer */
  shroud?: boolean;
  summary: Loc;
  specs: [string, string, string?][];
}

export interface FlightEvent {
  t: string;
  alt: number;
  vel: number;
  /** Çalışan aşama(lar) / firing stage(s) */
  active: string | string[] | null;
  drop?: string[];
  title: Loc;
  text: Loc;
}

export interface Mission {
  id: string;
  name: string;
  /** Seri / araç numarası (ör. AS-506, B1058) / vehicle serial */
  serial?: string;
  date: string;
  type: MissionType;
  outcome: "success" | "partial" | "failure";
  key?: boolean;
  image?: string;
  /** Fotoğraf atfı (kamu malı değilse) / photo attribution when not public domain */
  imageCredit?: string;
  /** Zaman çizelgesindeki kısa etiket / short label on the timeline node */
  short?: string;
  /** [kişi, rol, Ay'da yürüdü mü] / [person, role key, walked on the Moon] */
  crew?: [string, RoleKey, boolean?][];
  craft?: string;
  site?: Loc;
  summary: Loc;
  highlights: { tr: string[]; en: string[] };
}

export type MissionType = "test" | "crewed" | "landing" | "station" | "cargo" | "satellite" | "science";
export type RoleKey = "CDR" | "CMP" | "LMP" | "PLT" | "MS" | "FE" | "SFP" | "JOC";

export type Vec3 = [number, number, number];

/** Bir parçanın üzerindeki numaralı nokta / numbered hotspot on a component */
export interface Hotspot {
  pos: Vec3; label: Loc; text: Loc;
  /** yalnızca iç görünümde / only in cutaway/action mode */ inside?: boolean;
  /** Hareket eden model grubunun adı; nokta onunla birlikte taşınır / name of a moving model group the marker rides with */ follow?: string;
}

/** Yakından incelenen parça / a component examined up close */
export interface Component {
  id: string;
  /** 3B model anahtarı (src/rocket3d/parts) / 3D model key */
  model: string;
  name: Loc;
  short: Loc;
  summary: Loc;
  specs: [string, string, string?][];
  hotspots: Hotspot[];
  /** İç görünüm / eylem düğmesi etiketi / label for the cutaway or action toggle */
  action?: Loc;
  frame: { center: Vec3; radius: number };
  /** Eylem açıkken kamera çerçevesi / camera frame while the action is on */
  actionFrame?: { center: Vec3; radius: number };
  /** İnsan figürünün yeri (x, z) / where the human figure stands */
  human: [number, number];
  /** İnsan figürünün durduğu y / floor height for the human figure */
  floor?: number;
}

export interface Rocket {
  id: string;
  name: string;
  country: string;
  agency: string;
  heroImage: string;
  heroPosition?: string;
  tagline: Loc;
  stats: { key: string; value: number; unit: string; decimals?: number; label: Loc }[];
  facts: { k: Loc; v: Loc }[];
  overview: { tr: string[]; en: string[] };
  vehicle: { totalHeight: number; maxDiameter: number; stages: Stage[]; flight: FlightEvent[]; flightTitle: Loc };
  components: Component[];
  /** Görevler bölümünde ilk açılan görev / mission shown first */
  featuredMission?: string;
  /** Fırlatma sayısı görev listesinden farklıysa (ör. yüzlerce uçuş) / real launch count when only highlights are listed */
  launchCount?: { value: number; note: Loc };
  people: Record<string, string>;
  missions: Mission[];
  gallery: { src: string; caption: Loc; credit: string }[];
  trivia: Loc[];
}
