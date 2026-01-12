export interface Category {
  id: string;
  name: string;
  nameUz?: string;
  subcategories: Subcategory[];
}

export interface Subcategory {
  id: string;
  name: string;
  items: string[];
}
