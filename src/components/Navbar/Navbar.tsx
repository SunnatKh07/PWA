import styles from "./Navbar.module.css";
import { Category } from "../../types";
import { useLanguage } from "../../contexts/LanguageContext";

interface NavbarProps {
  categories: Category[];
  activeCategoryId: string;
  onCategorySelect: (categoryId: string) => void;
}

export const Navbar = ({
  categories,
  activeCategoryId,
  onCategorySelect,
}: NavbarProps) => {
  const { language, setLanguage, t } = useLanguage();

  return (
    <nav className={styles.navbar}>
      <div className={styles.logo}>{t("logo")}</div>
      <div className={styles.categories}>
        {categories.map((category) => (
          <button
            key={category.id}
            className={`${styles.categoryButton} ${
              category.id === activeCategoryId ? styles.active : ""
            }`}
            onClick={() => onCategorySelect(category.id)}
          >
            {language === "ru"
              ? category.name
              : category.nameUz || category.name}
          </button>
        ))}
      </div>
      <div className={styles.languageSelector}>
        <button
          className={`${styles.langButton} ${
            language === "ru" ? styles.active : ""
          }`}
          onClick={() => setLanguage("ru")}
        >
          {t("ru")}
        </button>
        <span className={styles.separator}>/</span>
        <button
          className={`${styles.langButton} ${
            language === "uz" ? styles.active : ""
          }`}
          onClick={() => setLanguage("uz")}
        >
          {t("uz")}
        </button>
      </div>
    </nav>
  );
};
