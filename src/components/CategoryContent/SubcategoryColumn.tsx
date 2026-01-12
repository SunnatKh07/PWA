import styles from "./SubcategoryColumn.module.css";

interface SubcategoryColumnProps {
  name: string;
  items: string[];
}

export const SubcategoryColumn = ({ name, items }: SubcategoryColumnProps) => {
  return (
    <div className={styles.column}>
      <h3 className={styles.subcategoryTitle}>{name}</h3>
      <ul className={styles.itemsList}>
        {items.map((item, index) => (
          <li key={index} className={styles.item}>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
};
