// Маппинг категорий к иконкам
export const categoryIcons: Record<string, string> = {
  smartphones: "smartphone",
  computers: "laptop",
  "tv-audio": "tv",
  climate: "air-conditioner",
  "home-appliances": "vacuum",
  office: "printer",
  kitchen: "refrigerator",
};

// Функция для получения пути к иконке
export const getCategoryIcon = (categoryId: string): string => {
  return categoryIcons[categoryId] || "default";
};
