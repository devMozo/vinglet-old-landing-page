import {FormattedMessage} from "react-intl";
import messages from "./messages";

const Intro = () => {
    return (
        <div className="bg-white py-6 sm:py-8 lg:py-12">
            <div className="max-w-screen-2xl px-4 md:px-8 mx-auto">
                <div className="bg-gray-100 rounded-lg px-4 py-6 md:py-8 lg:py-12">
                    <p className="text-indigo-500 lg:text-lg font-semibold text-center mb-2 md:mb-3">
                        <FormattedMessage {...messages.welcomeToVinglet} />
                    </p>

                    <h2 className="max-w-3xl mx-auto text-gray-800 text-2xl lg:text-3xl font-bold text-center mb-4 md:mb-6">
                        <FormattedMessage {...messages.platformFor} />
                    </h2>

                    <p className="max-w-screen-md text-gray-500 md:text-lg text-center mx-auto">
                        <FormattedMessage {...messages.strategicToolCalledVinglet} />
                    </p>
                </div>
            </div>
        </div>
    )
}

export default Intro;
