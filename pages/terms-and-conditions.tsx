import type {NextPage} from 'next';

import Header from "../src/components/Header/Header";
import Footer from "../src/components/Footer/Footer";
import {useAnalytics} from "../src/libs/analytics/useAnalytics";

const TermsAndConditions: NextPage = () => {
    const { pageView } = useAnalytics();

    pageView("/terms-and-conditions");

    return (
        <>
            <div className="bg-white pb-6 sm:pb-8 lg:pb-12">
                <div className="max-w-screen-2xl px-4 md:px-8 mx-auto">
                    <Header/>
                </div>
            </div>

            <Footer/>
        </>
    )
}

export default TermsAndConditions;
