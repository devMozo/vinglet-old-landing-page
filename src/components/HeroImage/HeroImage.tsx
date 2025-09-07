import Image from "next/image";
import {FormattedMessage} from "react-intl";

import {SolidLinkButton} from "../../common/Button/SolidButton/SolidLinkButton";
import getLinkFromAppVinglet from "../../utils/app-vinglet";

import messages from "./messages";

const HeroImage = () => {
    return (
        <section className="flex flex-col lg:flex-row justify-between gap-6 sm:gap-10 md:gap-16">
            <div className="xl:w-5/12 flex flex-col justify-center sm:text-center lg:text-left lg:py-12 xl:py-24">
                <p className="text-indigo-500 md:text-lg xl:text-xl font-semibold mb-4 md:mb-6">
                    <FormattedMessage {...messages.aNewWayOfOpenInnovation} />
                </p>

                <h1 className="text-black-800 text-4xl sm:text-5xl md:text-6xl font-bold mb-8 md:mb-12">
                    <FormattedMessage {...messages.sourceOfTalent} />
                </h1>

                <p className="lg:w-4/5 text-gray-500 xl:text-lg leading-relaxed mb-8 md:mb-12">
                    <FormattedMessage {...messages.platformForProfiles} />
                </p>

                <div className="flex flex-col sm:flex-row sm:justify-center lg:justify-start gap-2.5">
                    <SolidLinkButton href={getLinkFromAppVinglet("/login")}
                                     analyticsLinkText={"Login"}
                                     variant={"secondary"}>
                        <FormattedMessage {...messages.signIn} />
                    </SolidLinkButton>
                    <SolidLinkButton href={getLinkFromAppVinglet("/signup")}
                                     analyticsLinkText={"Signup"}
                                     variant="primary">
                        <FormattedMessage {...messages.signUp} />
                    </SolidLinkButton>
                </div>
            </div>
            <div className="xl:w-5/12 h-48 lg:h-auto relative bg-gray-100 overflow-hidden shadow-lg rounded-lg">
                <Image
                    className="object-cover object-center"
                    src="/university_onboarding.jpg"
                    loading="lazy"
                    alt="Photo Hero Image"
                    fill
                    sizes="100vw" />
            </div>
        </section>
    );
}

export default HeroImage;
