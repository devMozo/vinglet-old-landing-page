import Image from "next/image";
import {FormattedMessage} from "react-intl";

import {TextLinkButton} from "../../common/Button/TextButton/TextLinkButton";
import {SolidLinkButton} from "../../common/Button/SolidButton/SolidLinkButton";
import getLinkFromAppVinglet from "../../utils/app-vinglet";

import messages from "./messages";

const Content = () => {

    return (
        <div className="bg-white py-6 sm:py-8 lg:py-12">
            <div className="max-w-screen-xl px-4 md:px-8 mx-auto">
                <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
                    <div>
                        <div className="h-64 md:h-auto bg-gray-100 relative overflow-hidden rounded-lg shadow-lg">
                            <Image
                                src="/company_onboarding.jpg"
                                loading="lazy"
                                alt="Photo"
                                fill
                                className="object-cover object-center"
                                sizes="(max-width: 768px) 100vw, 50vw" />
                        </div>
                    </div>

                    <div className="md:pt-8">
                        <h2 className="text-gray-800 text-2xl sm:text-3xl font-bold text-center md:text-left mb-2 md:mb-4">
                            <FormattedMessage {...messages.doOpenInnovation} />
                        </h2>

                        <p className="text-gray-500 sm:text-lg mb-2 md:mb-4">
                            <FormattedMessage {...messages.youCanRegisterAsACompany} />
                        </p>

                        <p className="text-gray-500 sm:text-lg mb-2 md:mb-4">
                            <FormattedMessage {...messages.detailWhatNeedYouHave} />
                        </p>

                        <p className="text-gray-500 sm:text-lg mb-2 md:mb-4">
                            <FormattedMessage {...messages.onceTheInvitationIsAccepted} />
                        </p>

                        <p className="text-gray-500 sm:text-lg mb-2 md:mb-4">
                            <FormattedMessage {...messages.youWillReceiveProposals} />
                        </p>

                        <p className="text-gray-500 sm:text-lg mb-2 md:mb-4">
                            <FormattedMessage {...messages.challengesGivesUsAnExcellentOpportunity} />
                        </p>

                        <p className="text-gray-500 sm:text-lg mb-2 md:mb-4">
                            <FormattedMessage {...messages.youWillBeAbleToWorkWithStudentsEverywhere} />
                        </p>

                        <div className="flex mt-8 gap-5 items-center">
                            <SolidLinkButton href={getLinkFromAppVinglet("/signup")}
                                             analyticsLinkText="Sign up"
                                             variant="primary">
                                <FormattedMessage {...messages.startNow} />
                            </SolidLinkButton>
                            <TextLinkButton href={"https://youtu.be/tNiMvr3vmTE?list=TLGGfjW4NEzn4SYxNTA4MjAyMg"}
                                            analyticsLinkText="Check video tutorial"
                                            rel={"noreferrer nofollow noopener"}>
                                <FormattedMessage {...messages.checkVideoTutorial} />
                            </TextLinkButton>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Content;