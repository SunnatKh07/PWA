import styles from "./Sidebar.module.css";
import { SubcategoryItem } from "./SubcategoryItem";
import { Category } from "../../types";
import { ImagePlaceholder } from "../ImagePlaceholder/ImagePlaceholder";
import { useLanguage } from "../../contexts/LanguageContext";

interface SidebarProps {
  category: Category | null;
}

export const Sidebar = ({ category }: SidebarProps) => {
  const { language } = useLanguage();

  if (!category) {
    return (
      <aside className={styles.sidebar}>
        <div className={styles.emptyState}>
          {language === "ru" ? "Выберите категорию" : "Kategoriyani tanlang"}
        </div>
      </aside>
    );
  }

  const categoryName =
    language === "ru" ? category.name : category.nameUz || category.name;

  return (
    <aside className={styles.sidebar}>
      <div className={styles.categoryTitle}>
        <ImagePlaceholder size={20} />
        <h2 className={styles.title}>{categoryName}</h2>
      </div>
      <div className={styles.subcategoriesList}>
        {category.subcategories.map((subcategory) => (
          <SubcategoryItem
            key={subcategory.id}
            name={subcategory.name}
            itemCount={subcategory.items.length}
          />
        ))}
      </div>
    </aside>
  );
};
