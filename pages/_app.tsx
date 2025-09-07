import {useMemo} from "react";
import {IntlProvider} from "react-intl";
import Head from "next/head";
import type {AppProps} from 'next/app';

import English from '../content/compiled-locales/en.json';
import Spanish from '../content/compiled-locales/es.json';
import Catalan from '../content/compiled-locales/ca.json';
import Portuguese from '../content/compiled-locales/pt.json';
import {useLocales} from "../src/libs";

import '../styles/globals.css';

function MyApp({Component, pageProps}: AppProps) {
    const { currentShortLocale } = useLocales();

    const messages = useMemo(() => {
        switch (currentShortLocale) {
            case "en":
                return English;
            case "es":
                return Spanish;
            case "ca":
                return Catalan;
            case "pt":
                return Portuguese;
            default:
                return English;
        }
    }, [currentShortLocale]);

    return <IntlProvider messages={messages}
                         locale={currentShortLocale}
                         onError={(error) => console.log(error)}>
        <Head>
            <link rel="shortcut icon" href={"/logo.ico"}/>
            <title> Vinglet | A new way of open innovation </title>
            <meta charSet="utf-8" />
            <meta name="description" content="At Vinglet we democratize entrepreneurship profiles: individual, startup, advisor, company, university, institution, incubator, accelerator and business angel." />
            <meta
                name="viewport"
                content="initial-scale=1.0, width=device-width"
            />
        </Head>
        <Component {...pageProps} />
    </IntlProvider>
}

export default MyApp
