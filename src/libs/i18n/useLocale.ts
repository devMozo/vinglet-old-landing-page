import {useEffect, useState} from "react";

import {CookiesUtils} from "../../utils/CookiesUtils";

export enum Locales {
    english = "en",
    spanish = "es",
    catalan = "ca",
    portuguese = "pt",
}

export type AvailableLanguages = Record<Locales, boolean>;

export const availableLanguages: AvailableLanguages = {
    ca: true,
    en: true,
    es: true,
    pt: true
}

export const getCurrentLocale = () => {
    const currentLocale = CookiesUtils.getCookie("lang");
    const currentLocalePath = currentLocale ? `/${currentLocale}` : "";

    return {
        currentLocale,
        currentLocalePath,
    };
};

export const useLocales = () => {
    const {currentLocale} = getCurrentLocale();
    const [currentShortLocale, setCurrentShortLocale] = useState<Locales | undefined>(undefined);

    useEffect(() => {
        if (currentLocale && availableLanguages[currentLocale as Locales]) {
            setCurrentShortLocale(currentLocale as Locales)
            CookiesUtils.setCookieForever("lang", currentLocale);
            return;
        }

        const navigatorLanguage = typeof window !== 'undefined' ? window.navigator?.language : 'en';
        const [shortLocale] = navigatorLanguage.split("-") as [Locales];

        if (availableLanguages[shortLocale]) {
            setCurrentShortLocale(shortLocale);
            CookiesUtils.setCookieForever("lang", shortLocale);
        } else {
            setCurrentShortLocale(Locales.english);
            CookiesUtils.setCookieForever("lang", Locales.english);
        }
    }, [currentLocale]);

    return {
        currentShortLocale: currentShortLocale || Locales.english
    };
};
