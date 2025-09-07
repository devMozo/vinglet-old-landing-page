import {TextLinkButton} from "../../common/Button/TextButton/TextLinkButton";
import {SolidLinkButton} from "../../common/Button/SolidButton/SolidLinkButton";

type FeatureProps = {
    title: string;
    descriptions: string[];
    link: string;
    linkText: string;
    linkVideo: string;
    linkVideoText: string;
}

const Feature = ({
    title,
    descriptions,
    link,
    linkText,
                     linkVideo,
    linkVideoText
}: FeatureProps) => {
    return (
        <div className="flex flex-col justify-between border rounded-lg p-4 md:p-6">
            <div>
                <h3 className="text-lg md:text-xl font-semibold mb-2">
                    {title}
                </h3>
                {descriptions.map(description => (
                    <p key={description} className="text-gray-500 mb-4">
                        {description}
                    </p>
                ))}
            </div>
            <div className="flex mt-4 gap-5 items-center text-left">
                <SolidLinkButton href={link}
                                 analyticsLinkText={linkText}
                                 variant="primary">
                    {linkText}
                </SolidLinkButton>
                <TextLinkButton href={linkVideo}
                                analyticsLinkText={linkVideoText}
                                rel={"noreferrer nofollow noopener"}>
                    {linkVideoText}
                </TextLinkButton>
            </div>
        </div>
    )
}

export default Feature;
