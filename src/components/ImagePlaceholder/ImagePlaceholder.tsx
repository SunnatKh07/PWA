import styles from "./ImagePlaceholder.module.css";

interface ImagePlaceholderProps {
  size?: number;
}

export const ImagePlaceholder = ({ size = 100 }: ImagePlaceholderProps) => {
  return (
    <div
      className={styles.placeholder}
      style={
        {
          "--size": `${size}px`,
        } as React.CSSProperties & { "--size": string }
      }
    />
  );
};
