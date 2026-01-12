import { useState, useRef, useEffect } from "react";
import styles from "./Navbar.module.css";
import { useLanguage } from "../../contexts/LanguageContext";

export const Navbar = () => {
  const { language, setLanguage, t } = useLanguage();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleLanguageSelect = (lang: "ru" | "uz") => {
    setLanguage(lang);
    setIsDropdownOpen(false);
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles.logo}>{t("logo")}</div>
      <div className={styles.navItems}>
        <button className={styles.navItem}>{t("about")}</button>
        <button className={styles.navItem}>{t("contacts")}</button>
        <button className={styles.navItem}>{t("delivery")}</button>
        <button className={styles.navItem}>{t("warranty")}</button>
      </div>
      <div className={styles.languageSelector} ref={dropdownRef}>
        <button
          className={styles.langButton}
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
        >
          <span className={styles.globeIcon}>🌍</span>
          <span className={styles.langText}>{t(language)}</span>
          <span className={styles.chevron}>▼</span>
        </button>
        {isDropdownOpen && (
          <div className={styles.dropdown}>
            <button
              className={`${styles.dropdownItem} ${
                language === "ru" ? styles.active : ""
              }`}
              onClick={() => handleLanguageSelect("ru")}
            >
              {t("ru")}
            </button>
            <button
              className={`${styles.dropdownItem} ${
                language === "uz" ? styles.active : ""
              }`}
              onClick={() => handleLanguageSelect("uz")}
            >
              {t("uz")}
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};
