import {FormattedMessage} from "react-intl";

import {Member} from "./Member";
import messages from "./messages";

const OurTeam = () => {
    return (
        <div id="our-team" className="bg-white py-6 sm:py-8 lg:py-12">
            <div className="max-w-screen-xl px-4 md:px-8 mx-auto">

                <div className="mb-10 md:mb-16">
                    <h2 className="text-gray-800 text-2xl lg:text-3xl font-bold text-center mb-4 md:mb-6">
                        <FormattedMessage {...messages.meetOurTeam} />
                    </h2>

                    <p className="max-w-screen-md text-gray-500 md:text-lg text-center mx-auto">
                        <FormattedMessage {...messages.theseAreOurExpertsInsideVinglet} />
                    </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-8">
                    <Member photo={{
                            src: "/MOZO.jpg",
                            alt: "Photo of Nicolás Mozo"
                        }}
                            name="Nicolás Mozo"
                            role="CDO"
                            social={{
                                linkedin: "https://www.linkedin.com/in/nicolasmozo"
                            }}
                    />
                    <Member photo={{
                                src: "/ANGEL.jpg",
                                alt: "Photo of Ángel Landoni"
                            }}
                            name="Ángel Landoni"
                            role="CPO"
                            social={{
                                linkedin: "https://www.linkedin.com/in/angellandoni"
                            }}
                    />
                    <Member photo={{
                                src: "/VICTOR.jpg",
                                alt: "Photo of Víctor Saavedra"
                            }}
                            name="Víctor Saavedra"
                            role="CTO"
                            social={{
                                linkedin: "https://www.linkedin.com/in/saavedravictor"
                            }}
                    />
                    <Member photo={{
                                src: "/ALVARO.jpg",
                                alt: "Photo of Álvaro González de León"
                            }}
                            name="Álvaro González de León"
                            role="COO"
                            social={{
                                linkedin: "https://www.linkedin.com/in/alvarogdelb",
                            }}
                    />
                    <Member photo={{
                                src: "/ISAAC.jpg",
                                alt: "Photo of Isaac Romà"
                            }}
                            name="Isaac Romà"
                            role="CEO"
                            social={{
                                linkedin: "https://www.linkedin.com/in/isaacroma",
                                youtube: "https://www.youtube.com/channel/UCoMTYphXEKxPAXJoYXDczCw",
                                instagram: "https://www.instagram.com/isaac.roma"
                            }}
                    />
                </div>
            </div>
        </div>
    )
}

export default OurTeam;
