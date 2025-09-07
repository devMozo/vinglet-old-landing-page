import {FormattedMessage, useIntl} from "react-intl";

import getLinkFromAppVinglet from "../../utils/app-vinglet";

import Feature from "./Feature";
import messages from "./messages";

const Features = () => {
    const { formatMessage } = useIntl();

    return (
        <div id="features" className="bg-white py-6 sm:py-8 lg:py-12">
            <div className="max-w-screen-2xl px-4 md:px-8 mx-auto">
                <div className="mb-10 md:mb-16">
                    <h2 className="text-gray-800 text-2xl lg:text-3xl font-bold text-center mb-4 md:mb-6">
                        <FormattedMessage {...messages.advantages} />
                    </h2>
                </div>

                <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-8">
                    <Feature title={"Startup"}
                             descriptions={[
                                 formatMessage(messages.startUpFirstAdvantage),
                                 formatMessage(messages.startUpSecondAdvantage),
                             ]}
                             link={getLinkFromAppVinglet("/startups/explorer")}
                             linkText={formatMessage(messages.seeMore)}
                             linkVideo={"https://youtu.be/ZxO1IJgfh3Q?list=TLGGhH8dPzNAvycxNTA4MjAyMg"}
                             linkVideoText={formatMessage(messages.checkVideoTutorial)} />

                    <Feature title={"E-learning"}
                             descriptions={[
                                 formatMessage(messages.elearningFirstAdvantage),
                                 formatMessage(messages.elearningSecondAdvantage),
                             ]}
                             link={getLinkFromAppVinglet("/elearnings")}
                             linkText={formatMessage(messages.seeMore)}
                             linkVideo={"https://youtu.be/ML38WgVFySQ?list=TLGGenq4rSNnmqQxNTA4MjAyMg"}
                             linkVideoText={formatMessage(messages.checkVideoTutorial)} />

                    <Feature title={"Marketplace"}
                             descriptions={[
                                 formatMessage(messages.marketplaceFirstAdvantage),
                                 formatMessage(messages.marketplaceSecondAdvantage),
                             ]}
                             link={getLinkFromAppVinglet("/marketplaces/explorer")}
                             linkText={formatMessage(messages.seeMore)}
                             linkVideo={"https://youtu.be/Z7oVG6qwl7w?list=TLGGl2JXTcGCotExNTA4MjAyMg"}
                             linkVideoText={formatMessage(messages.checkVideoTutorial)} />

                    <Feature title={formatMessage(messages.investors)}
                             descriptions={[
                                 formatMessage(messages.investorsFirstAdvantage),
                             ]}
                             link={getLinkFromAppVinglet("/postulate/explorer")}
                             linkText={formatMessage(messages.seeMore)}
                             linkVideo={"https://youtu.be/BMjRn8iY9Ls?list=TLGGoQQwpIwWkMYxNTA4MjAyMg"}
                             linkVideoText={formatMessage(messages.checkVideoTutorial)} />

                    <Feature title={formatMessage(messages.attractTalent)}
                             descriptions={[
                                 formatMessage(messages.attractTalentFirstAdvantage),
                                 formatMessage(messages.attractTalentSecondAdvantage),
                             ]}
                             link={getLinkFromAppVinglet("/talents/explorer")}
                             linkText={formatMessage(messages.seeMore)}
                             linkVideo={"https://youtu.be/jNPEeM1OzpU?list=TLGG6MSGPUgHL0QxNTA4MjAyMg"}
                             linkVideoText={formatMessage(messages.checkVideoTutorial)} />
                </div>
            </div>
        </div>
    )
}

export default Features;
