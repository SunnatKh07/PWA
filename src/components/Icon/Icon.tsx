import styles from "./Icon.module.css";
import { getCategoryIcon } from "../../assets/icons";

// Импорт SVG как URL для использования в img тегах
import smartphoneIcon from "../../assets/icons/smartphone.svg?url";
import laptopIcon from "../../assets/icons/laptop.svg?url";
import tvIcon from "../../assets/icons/tv.svg?url";
import airConditionerIcon from "../../assets/icons/air-conditioner.svg?url";
import vacuumIcon from "../../assets/icons/vacuum.svg?url";
import printerIcon from "../../assets/icons/printer.svg?url";
import refrigeratorIcon from "../../assets/icons/refrigerator.svg?url";
import defaultIcon from "../../assets/icons/default.svg?url";

interface IconProps {
  name: string;
  size?: number;
  className?: string;
}

const iconMap: Record<string, string> = {
  smartphone: smartphoneIcon,
  laptop: laptopIcon,
  tv: tvIcon,
  "air-conditioner": airConditionerIcon,
  vacuum: vacuumIcon,
  printer: printerIcon,
  refrigerator: refrigeratorIcon,
  default: defaultIcon,
};

export const Icon = ({ name, size = 24, className }: IconProps) => {
  const iconName = getCategoryIcon(name);
  const iconSrc = iconMap[iconName] || iconMap.default;

  return (
    <img
      src={iconSrc}
      alt={iconName}
      className={`${styles.icon} ${className || ""}`}
      width={size}
      height={size}
    />
  );
};
