export type NutrionItem = {
  title: string;
  value: string | null | number;
};

export type DetailNutritionalListProps = {
  nutritional: NutrionItem[] | undefined;
  foodSlug: string
};
