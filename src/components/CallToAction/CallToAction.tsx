import {FormattedMessage} from "react-intl";

import {SolidLinkButton} from "../../common/Button/SolidButton/SolidLinkButton";
import getLinkFromAppVinglet from "../../utils/app-vinglet";

import messages from "./messages";

const CallToAction = () => {
    return <div className="bg-white py-6 sm:py-8 lg:py-12">
        <div className="max-w-screen-2xl px-4 md:px-8 mx-auto">
            <div className="flex flex-col items-center bg-gray-100 rounded-lg p-4 sm:p-8">
                <div className="mb-4 sm:mb-8">
                    <h2 className="text-indigo-500 text-xl sm:text-2xl lg:text-3xl font-bold text-center">
                        <FormattedMessage {...messages.areYouReady} />
                    </h2>
                    <p className="text-gray-500 text-center">
                        <FormattedMessage {...messages.startEnjoyingVingletExperience} />
                    </p>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-center lg:justify-start gap-2.5">
                    <SolidLinkButton href={getLinkFromAppVinglet("/signup")}
                                     analyticsLinkText="Sign up"
                                     variant="primary">
                        <FormattedMessage {...messages.startRightNow} />
                    </SolidLinkButton>
                </div>
            </div>
        </div>
    </div>
}

export default CallToAction;