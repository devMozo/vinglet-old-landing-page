import Image from "next/image";
import Link from "next/link";
import {FormattedMessage} from "react-intl";

import getLinkFromAppVinglet from "../../utils/app-vinglet";

import messages from "./messages";
import FooterLink from "./FooterLink";

const Footer = () => {

    return (
        <div className="bg-gray-900">
            <footer className="max-w-screen-2xl px-4 md:px-8 mx-auto">
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-12 lg:gap-8 pt-10 lg:pt-12 mb-16">
                    <div className="col-span-full lg:col-span-2">
                        <div className="lg:-mt-10 mb-4">
                            <Link href="/" aria-label="Vinglet's Logo">

                                <Image
                                    className="block"
                                    alt="Vinglet's Logo"
                                    src="/vinglet-logo.webp"
                                    width={140}
                                    height={70}
                                    sizes="100vw"
                                    style={{
                                        width: "100%",
                                        height: "auto"
                                    }} />

                            </Link>
                        </div>

                        <p className="text-gray-400 sm:pr-8">
                            Ronda Sant Pere, 16.
                        </p>

                        <p className="text-gray-400 sm:pr-8">
                            Postal code 08010 Barcelona,
                        </p>

                        <p className="text-gray-400 sm:pr-8">
                            Spain
                        </p>

                        <p className="text-gray-400 sm:pr-8 mb-6">
                            info@vinglet.com
                        </p>


                        <div className="flex gap-4">
                            <a href="https://www.instagram.com/vingletcom"
                               target="_blank"
                               rel="noreferrer noopener nofollow"
                               className="text-gray-400 hover:text-gray-500 active:text-gray-600 transition duration-100">
                                <svg className="w-5 h-5" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"
                                     xmlns="http://www.w3.org/2000/svg">
                                    <path
                                        d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                                </svg>
                            </a>

                            <a href="https://www.youtube.com/channel/UC0YlJIQUmN9wJngeo80N0Ew"
                               target="_blank"
                               rel="noreferrer noopener nofollow"
                               className="text-gray-400 hover:text-gray-500 active:text-gray-600 transition duration-100">
                                <svg className="w-5 h-5"  xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                                    <path
                                        d="M8.051 1.999h.089c.822.003 4.987.033 6.11.335a2.01 2.01 0 0 1 1.415 1.42c.101.38.172.883.22 1.402l.01.104.022.26.008.104c.065.914.073 1.77.074 1.957v.075c-.001.194-.01 1.108-.082 2.06l-.008.105-.009.104c-.05.572-.124 1.14-.235 1.558a2.007 2.007 0 0 1-1.415 1.42c-1.16.312-5.569.334-6.18.335h-.142c-.309 0-1.587-.006-2.927-.052l-.17-.006-.087-.004-.171-.007-.171-.007c-1.11-.049-2.167-.128-2.654-.26a2.007 2.007 0 0 1-1.415-1.419c-.111-.417-.185-.986-.235-1.558L.09 9.82l-.008-.104A31.4 31.4 0 0 1 0 7.68v-.123c.002-.215.01-.958.064-1.778l.007-.103.003-.052.008-.104.022-.26.01-.104c.048-.519.119-1.023.22-1.402a2.007 2.007 0 0 1 1.415-1.42c.487-.13 1.544-.21 2.654-.26l.17-.007.172-.006.086-.003.171-.007A99.788 99.788 0 0 1 7.858 2h.193zM6.4 5.209v4.818l4.157-2.408L6.4 5.209z"/>
                                </svg>
                            </a>

                            <a href="https://www.linkedin.com/company/vinglet"
                               target="_blank"
                               rel="noreferrer noopener nofollow"
                               className="text-gray-400 hover:text-gray-500 active:text-gray-600 transition duration-100">
                                <svg className="w-5 h-5" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"
                                     xmlns="http://www.w3.org/2000/svg">
                                    <path
                                        d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                                </svg>
                            </a>
                        </div>

                    </div>


                    <div>
                        <div className="text-gray-100 font-bold tracking-widest uppercase mb-4">
                            <FormattedMessage {...messages.products} />
                        </div>

                        <nav className="flex flex-col gap-4">
                            <FooterLink href={getLinkFromAppVinglet("/startups/explorer")}
                                        analyticLinkText={"StartUps"}>
                                StartUps
                            </FooterLink>

                            <FooterLink href={getLinkFromAppVinglet("/talents/explorer")}
                                        analyticLinkText={"Talent"}>
                                <FormattedMessage {...messages.talent} />
                            </FooterLink>

                            <FooterLink href={getLinkFromAppVinglet("/elearnings")}
                                        analyticLinkText={"Elearning"}>
                                E-learning
                            </FooterLink>

                            <FooterLink href={getLinkFromAppVinglet("/marketplaces/explorer")}
                                        analyticLinkText={"Marketplace"}>
                                Marketplace
                            </FooterLink>

                            <FooterLink href={getLinkFromAppVinglet("/postulate/explorer")}
                                        analyticLinkText={"Postulate"}>
                                <FormattedMessage {...messages.postulate} />
                            </FooterLink>

                            <FooterLink href={getLinkFromAppVinglet("/searcher/challenges")}
                                        analyticLinkText={"Challenges"}>
                                <FormattedMessage {...messages.challenges} />
                            </FooterLink>
                        </nav>
                    </div>

                    <div>
                        <div className="text-gray-100 font-bold tracking-widest uppercase mb-4">
                            <FormattedMessage {...messages.company} />
                        </div>

                        <nav className="flex flex-col gap-4">
                            <FooterLink href="/"
                                        analyticLinkText={"Home"}>
                                <FormattedMessage {...messages.home} />
                            </FooterLink>

                            <FooterLink href="#features"
                                        analyticLinkText={"Features"}>
                                <FormattedMessage {...messages.features} />
                            </FooterLink>

                            <FooterLink href={getLinkFromAppVinglet("/pricing")}
                                        analyticLinkText={"Pricing"}>
                                <FormattedMessage {...messages.pricing} />
                            </FooterLink>

                            <FooterLink href="#our-team"
                                        analyticLinkText={"About"}>
                                <FormattedMessage {...messages.about} />
                            </FooterLink>
                        </nav>
                    </div>

                    <div>
                        <div className="text-gray-100 font-bold tracking-widest uppercase mb-4">
                            <FormattedMessage {...messages.support} />
                        </div>

                        <nav className="flex flex-col gap-4">
                            <FooterLink href={getLinkFromAppVinglet("/help")}
                                        analyticLinkText={"Help"}>
                                <FormattedMessage {...messages.help} />
                            </FooterLink>
                        </nav>
                    </div>

                    <div>
                        <div className="text-gray-100 font-bold tracking-widest uppercase mb-4">
                            <FormattedMessage {...messages.legal} />
                        </div>

                        <nav className="flex flex-col gap-4">
                            <FooterLink href="https://legal.vinglet.com/TyC.pdf"
                                        analyticLinkText={"Terms and conditions"}
                                        target="_blank">
                                <FormattedMessage {...messages.termsAndConditions} />
                            </FooterLink>

                            <FooterLink href={"/cookies-policy"}
                                        analyticLinkText={"Cookies policy"}>
                                <FormattedMessage {...messages.cookiesPolicy} />
                            </FooterLink>

                            <FooterLink href={"/privacy-policy"}
                                        analyticLinkText={"Privacy policy"}>
                                <FormattedMessage {...messages.privacyPolicy} />
                            </FooterLink>

                            <FooterLink href={"/legal-warning"}
                                        analyticLinkText={"Legal warning"}>
                                <FormattedMessage {...messages.legalWarning} />
                            </FooterLink>
                        </nav>
                    </div>

                </div>

                <div
                    className="text-gray-400 text-sm text-center border-t border-gray-800 py-8">{new Date().getFullYear()} -
                    Vinglet. All rights reserved.
                </div>
            </footer>
        </div>
    );
};

export default Footer;