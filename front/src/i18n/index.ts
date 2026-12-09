import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from 'i18next-browser-languagedetector'

import fr from "./locales/fr/common.json"
import en from "./locales/en/common.json"

export const defaultNS = "common"
export const resources = {
    fr: { common:fr },
    en: { common:en },
} as const

i18n.on('languageChanged', (lng) => {
    document.documentElement.lang = lng;
})

i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
        resources,
        defaultNS,
        fallbackLng: 'fr',
        supportedLngs: ['fr', 'en'],
        interpolation: { escapeValue: false },
        detection: {
            order: ['localStorage', 'navigator'],
            caches: ['localStorage'],
        },
    })

export default i18n;
