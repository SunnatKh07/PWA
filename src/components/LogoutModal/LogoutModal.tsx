import styles from "./LogoutModal.module.css";
import { useLanguage } from "../../contexts/LanguageContext";

interface LogoutModalProps {
  onConfirm: () => void;
  onCancel: () => void;
}

export const LogoutModal = ({ onConfirm, onCancel }: LogoutModalProps) => {
  const { t } = useLanguage();

  return (
    <div className={styles.overlay} onClick={onCancel}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <h3 className={styles.title}>{t("confirmLogout")}</h3>
        <p className={styles.message}>{t("confirmLogoutMessage")}</p>
        <div className={styles.buttons}>
          <button className={styles.cancelButton} onClick={onCancel}>
            {t("cancel")}
          </button>
          <button className={styles.confirmButton} onClick={onConfirm}>
            {t("yes")}
          </button>
        </div>
      </div>
    </div>
  );
};
