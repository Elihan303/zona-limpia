export enum CategoriesServices {
  water = "water",
  sanitation = "sanitation",
  reforms = "reforms",
}

export const CategoriesServicesLabels: Record<CategoriesServices, string> = {
  [CategoriesServices.water]: "Agua y Saneamiento",
  [CategoriesServices.sanitation]: "Limpieza Especializada",
  [CategoriesServices.reforms]: "Construcción y Adecuación",
};
