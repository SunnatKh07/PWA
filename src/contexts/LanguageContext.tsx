import { createContext, useContext, useState, ReactNode } from "react";

type Language = "ru" | "uz";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
);

const translations: Record<Language, Record<string, string>> = {
  ru: {
    logo: "LOGO",
    about: "О нас",
    contacts: "Контакты",
    delivery: "Доставка",
    warranty: "Гарантия",
    selectCategory: "Выберите категорию",
    logout: "Выйти",
    confirmLogout: "Выйти?",
    confirmLogoutMessage: "Вы точно хотите выйти?",
    yes: "Да",
    cancel: "Отмена",
    ru: "Ру",
    uz: "O'z",
  },
  uz: {
    logo: "LOGO",
    about: "Biz haqimizda",
    contacts: "Kontaktlar",
    delivery: "Yetkazib berish",
    warranty: "Kafolat",
    selectCategory: "Kategoriyani tanlang",
    logout: "Chiqish",
    confirmLogout: "Chiqish?",
    confirmLogoutMessage: "Siz haqiqatan ham chiqmoqchimisiz?",
    yes: "Ha",
    cancel: "Bekor qilish",
    ru: "Ру",
    uz: "O'z",
  },
};

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>("ru");

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
};
