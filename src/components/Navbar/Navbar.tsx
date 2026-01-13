import { useState, useRef, useEffect } from "react";
import styles from "./Navbar.module.css";
import { useLanguage } from "../../contexts/LanguageContext";
import { LogoutModal } from "../LogoutModal/LogoutModal";
import logoSrc from "../../assets/logo/logo.png";

interface NavbarProps {
  onLogout: () => void;
}

export const Navbar = ({ onLogout }: NavbarProps) => {
  const { language, setLanguage, t } = useLanguage();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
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
      <div className={styles.logo}>
        <img src={logoSrc} alt={t("logo") || "Logo"} className={styles.logoImage} />
      </div>
      <div className={styles.navItems}>
        <button className={styles.navItem}>{t("about")}</button>
        <button className={styles.navItem}>{t("contacts")}</button>
        <button className={styles.navItem}>{t("delivery")}</button>
        <button className={styles.navItem}>{t("warranty")}</button>
      </div>
      <div className={styles.rightSection}>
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
                className={`${styles.dropdownItem} ${language === "ru" ? styles.active : ""
                  }`}
                onClick={() => handleLanguageSelect("ru")}
              >
                {t("ru")}
              </button>
              <button
                className={`${styles.dropdownItem} ${language === "uz" ? styles.active : ""
                  }`}
                onClick={() => handleLanguageSelect("uz")}
              >
                {t("uz")}
              </button>
            </div>
          )}
        </div>
        <button
          className={styles.logoutButton}
          onClick={() => setIsLogoutModalOpen(true)}
        >
          {t("logout")}
        </button>
      </div>
      {isLogoutModalOpen && (
        <LogoutModal
          onConfirm={() => {
            setIsLogoutModalOpen(false);
            onLogout();
          }}
          onCancel={() => setIsLogoutModalOpen(false)}
        />
      )}
    </nav>
  );
};
