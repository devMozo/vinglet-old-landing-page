import Link from "next/link"
import Image from "next/image";
import {FormattedMessage} from "react-intl";

import {SolidLinkButton} from "../../common/Button/SolidButton/SolidLinkButton";
import {TextLinkButton} from "../../common/Button/TextButton/TextLinkButton";
import getLinkFromAppVinglet from "../../utils/app-vinglet";

import messages from "./messages";
import {useAnalytics} from "../../libs/analytics/useAnalytics";

const Header = () => {
    const { event } = useAnalytics();

    const onClickOnVingletLogo = () => {
        event("Clicking on Vinglet's Logo", {
            from: window.location.href,
            to: "/",
        });
    };

    return (
        <header className="flex justify-between items-center py-4 md:py-8 mb-8 md:mb-12 xl:mb-16">
            <div className="w-32 sm:w-44 block  md:text-3xl">
                <Link href="/" aria-label="Vinglet's Logo" legacyBehavior>
                    <Image
                        className="block"
                        alt="Vinglet's Logo"
                        src="/logo-complete.png"
                        width={210}
                        height={100}
                        onClick={onClickOnVingletLogo}
                        sizes="100vw"
                        style={{
                            width: "100%",
                            height: "auto"
                        }} />
                </Link>
            </div>
            <nav className="hidden lg:flex gap-12">
                <TextLinkButton href="/"
                                analyticsLinkText={"Home"}>
                    <FormattedMessage {...messages.home} />
                </TextLinkButton>
                <TextLinkButton href="#features"
                                analyticsLinkText={"Features"}>
                    <FormattedMessage {...messages.features} />
                </TextLinkButton>
                <TextLinkButton href={getLinkFromAppVinglet("/pricing")}
                                analyticsLinkText={"Pricing"}>
                    <FormattedMessage {...messages.pricing} />
                </TextLinkButton>
                <TextLinkButton href="#our-team"
                                analyticsLinkText={"About"}>
                    <FormattedMessage {...messages.about} />
                </TextLinkButton>
            </nav>
            <div className="hidden lg:flex flex-col sm:flex-row sm:justify-center lg:justify-start gap-2.5 -ml-8">
                <SolidLinkButton href={getLinkFromAppVinglet("/login")}
                                 analyticsLinkText={"Login"}
                                 variant="secondary">
                    <FormattedMessage {...messages.signIn} />
                </SolidLinkButton>

                <SolidLinkButton href={getLinkFromAppVinglet("/signup")}
                                 analyticsLinkText={"Signup"}
                                 variant="primary">
                    <FormattedMessage {...messages.signUp} />
                </SolidLinkButton>
            </div>
        </header>
    );
};

export default Header;