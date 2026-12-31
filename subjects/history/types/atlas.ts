export interface AtlasScene {
  title: string;
  body: string;
}

export interface AtlasTopic {
  id: string;
  name: string;
  scenes: AtlasScene[];
}

export interface AtlasEra {
  /** Same ids as the timeline's eras. */
  id: string;
  name: string;
  sub: string;
  topics: AtlasTopic[];
}
