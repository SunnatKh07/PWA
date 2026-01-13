import styles from "./SubcategoryColumn.module.css";
import { useLanguage } from "../../contexts/LanguageContext";

interface SubcategoryColumnProps {
  name: string;
  nameUz?: string;
  items: string[];
  itemsUz?: string[];
}

export const SubcategoryColumn = ({
  name,
  nameUz,
  items,
  itemsUz,
}: SubcategoryColumnProps) => {
  const { language } = useLanguage();

  const displayName = language === "ru" ? name : nameUz || name;
  const displayItems = language === "ru" ? items : itemsUz || items;

  return (
    <div className={styles.column}>
      <h3 className={styles.subcategoryTitle}>{displayName}</h3>
      <ul className={styles.itemsList}>
        {displayItems.map((item, index) => (
          <li key={index} className={styles.item}>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
};
