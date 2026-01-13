import styles from "./Sidebar.module.css";
import { CategoryItem } from "./CategoryItem";
import { Category } from "../../types";
import { useLanguage } from "../../contexts/LanguageContext";

interface SidebarProps {
  categories: Category[];
  activeCategoryId: string;
  onCategorySelect: (categoryId: string) => void;
}

export const Sidebar = ({
  categories,
  activeCategoryId,
  onCategorySelect,
}: SidebarProps) => {
  const { language } = useLanguage();

  return (
    <aside className={styles.sidebar}>
      <div className={styles.categoriesList}>
        {categories.map((category) => {
          const categoryName =
            language === "ru"
              ? category.name
              : category.nameUz || category.name;
          return (
            <CategoryItem
              key={category.id}
              name={categoryName}
              categoryId={category.id}
              isActive={category.id === activeCategoryId}
              onClick={() => onCategorySelect(category.id)}
            />
          );
        })}
      </div>
    </aside>
  );
};
