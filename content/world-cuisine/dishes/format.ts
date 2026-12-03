export interface DishGroupInput {
  slug: string;
  name: string;
  rows: string;
}

export type DishCatalog = Readonly<Record<string, readonly DishGroupInput[]>>;
