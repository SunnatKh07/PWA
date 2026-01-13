import styles from "./CategoryItem.module.css";
import { Icon } from "../Icon/Icon";
import arrowIcon from "../../assets/icons/arrow-right.svg?url";

interface CategoryItemProps {
  name: string;
  categoryId: string;
  isActive: boolean;
  onClick: () => void;
}

export const CategoryItem = ({
  name,
  categoryId,
  isActive,
  onClick,
}: CategoryItemProps) => {
  return (
    <div
      className={`${styles.categoryItem} ${isActive ? styles.active : ""}`}
      onClick={onClick}
    >
      <div className={styles.iconWrapper}>
        <Icon name={categoryId} size={24} />
      </div>
      <span className={styles.categoryName}>{name}</span>
      <img
        src={arrowIcon}
        alt="arrow"
        className={styles.arrow}
      />
    </div>
  );
};
