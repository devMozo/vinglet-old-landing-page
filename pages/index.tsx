import type {NextPage} from 'next';

import Header from "../src/components/Header/Header";
import HeroImage from "../src/components/HeroImage/HeroImage";
import Features from "../src/components/Features/Features";
import Content from "../src/components/Content/Content";
import Stats from "../src/components/Stats/Stats";
import OurTeam from "../src/components/OurTeam/OurTeam";
import Footer from "../src/components/Footer/Footer";
import CallToAction from "../src/components/CallToAction/CallToAction";
import Intro from "../src/components/Intro/Intro";
import {useAnalytics} from "../src/libs/analytics/useAnalytics";

const Home: NextPage = () => {
    const { pageView } = useAnalytics();

    pageView("/");

    return (
        <>
            <div className="bg-white pb-6 sm:pb-8 lg:pb-12">
                <div className="max-w-screen-2xl px-4 md:px-8 mx-auto">
                    <Header/>
                    <HeroImage/>
                </div>
            </div>

            <Intro />

            <Features/>

            <Content/>

            <Stats/>

            <OurTeam/>

            <CallToAction />

            <Footer/>
        </>
    )
}

export default Home;
