import styles from "./CategoryItem.module.css";
import { ImagePlaceholder } from "../ImagePlaceholder/ImagePlaceholder";

interface CategoryItemProps {
  name: string;
  isActive: boolean;
  onClick: () => void;
}

export const CategoryItem = ({
  name,
  isActive,
  onClick,
}: CategoryItemProps) => {
  return (
    <div
      className={`${styles.categoryItem} ${isActive ? styles.active : ""}`}
      onClick={onClick}
    >
      <div className={styles.iconWrapper}>
        <ImagePlaceholder size={24} />
      </div>
      <span className={styles.categoryName}>{name}</span>
      <span className={styles.arrow}>&gt;</span>
    </div>
  );
};
