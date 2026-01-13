import styles from "./CategoryContent.module.css";
import { SubcategoryColumn } from "./SubcategoryColumn";
import { Category } from "../../types";
import { useLanguage } from "../../contexts/LanguageContext";

interface CategoryContentProps {
  category: Category | null;
}

export const CategoryContent = ({ category }: CategoryContentProps) => {
  const { language } = useLanguage();

  if (!category) {
    return (
      <div className={styles.content}>
        <div className={styles.emptyState}>
          <div className={styles.photoPlaceholder}></div>
        </div>
      </div>
    );
  }

  const categoryName =
    language === "ru" ? category.name : category.nameUz || category.name;

  return (
    <div className={styles.content}>
      <h1 className={styles.categoryTitle}>{categoryName}</h1>
      <div className={styles.subcategoriesGrid}>
        {category.subcategories.map((subcategory) => (
          <SubcategoryColumn
            key={subcategory.id}
            name={subcategory.name}
            nameUz={subcategory.nameUz}
            items={subcategory.items}
            itemsUz={subcategory.itemsUz}
          />
        ))}
      </div>
    </div>
  );
};
