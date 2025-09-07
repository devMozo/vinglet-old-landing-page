import type {NextPage} from 'next';

import Header from "../src/components/Header/Header";
import Footer from "../src/components/Footer/Footer";
import {useAnalytics} from "../src/libs/analytics/useAnalytics";

const CookiesPolicy: NextPage = () => {
    const { pageView } = useAnalytics();

    pageView("/cookies-policy");

    return (
        <>
            <div className="bg-white pb-6 sm:pb-8 lg:pb-12">
                <div className="max-w-screen-2xl px-4 md:px-8 mx-auto">
                    <Header/>
                </div>
            </div>

            <div className="bg-white pb-28 sm:pb-32 lg:pb-44">
                <div className="max-w-screen-md px-4 md:px-8 mx-auto">
                    <h1 className="text-gray-800 text-2xl sm:text-3xl font-bold text-center mb-4 md:mb-6">
                        Cookies Policy
                    </h1>

                    <p className="text-gray-500 sm:text-lg mb-6 md:mb-8">
                        Cookies are small files stored on your system, which provide VINGLET with information about your profile; but remember that cookies by themselves do not reveal personal information about the Users in question, since they are only associated with your IP address.
                        <br/><br/>
                        The use of cookies is a ubiquitous tool, used to update the contents of the Vinglet website platform to the profiles of the Users.
                        <br/><br/>
                        If you wish to prevent the use of cookies, you can deactivate them in your browser settings, although, in this case, it is likely that certain services on our website will not work correctly.
                        <br/><br/>
                        In the case of the Mobile Application, it saves the necessary data locally on your phone so that you can automatically access it each time you open the Mobile Application. Thus you will not have to complete the log-in each time you enter.
                    </p>
                </div>
            </div>

            <Footer/>
        </>
    )
}

export default CookiesPolicy;
