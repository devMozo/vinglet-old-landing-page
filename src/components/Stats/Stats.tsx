import {Stat} from "./Stat";
import {FormattedMessage, useIntl} from "react-intl";
import messages from "./messages";

const Stats = () => {
    const { formatMessage } = useIntl();

    return <div className="bg-white py-6 sm:py-8 lg:py-12">
        <div className="max-w-screen-lg px-4 md:px-8 mx-auto">
             <div className="mb-8 md:mb-12">
                <h2 className="text-gray-800 text-2xl lg:text-3xl font-bold text-center mb-4 md:mb-6">
                    <FormattedMessage {...messages.ourNumbers} />
                </h2>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 bg-indigo-500 rounded-lg gap-6 md:gap-8 p-6 md:p-8">
                <Stat value="+100k" title={formatMessage(messages.students)} />
                <Stat value="46" title={formatMessage(messages.universities)} />
                <Stat value="10" title={formatMessage(messages.countriesInWhichWeHavePresence)} />
                <Stat value="20" title={formatMessage(messages.activeChallenges)} />
            </div>
        </div>
    </div>
};

export default Stats;