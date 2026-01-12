import styles from "./SubcategoryItem.module.css";

interface SubcategoryItemProps {
  name: string;
  itemCount: number;
}

export const SubcategoryItem = ({ name, itemCount }: SubcategoryItemProps) => {
  return (
    <div className={styles.subcategoryItem}>
      <span className={styles.subcategoryName}>{name}</span>
      <span className={styles.arrow}>&gt;</span>
    </div>
  );
};
