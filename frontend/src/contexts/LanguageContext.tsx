
import { createContext, useContext, useEffect, useState } from "react";

const LanguageContext = createContext<any>(null);

export const LanguageProvider = ({ children }: any) => {
  const [lang, setLang] = useState("bn");

  useEffect(() => {
    const browserLang = navigator.language.startsWith("bn") ? "bn" : "en";
    setLang(browserLang);
  }, []);

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLang = () => useContext(LanguageContext);
