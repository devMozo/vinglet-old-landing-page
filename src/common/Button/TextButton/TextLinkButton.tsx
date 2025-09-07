import {AnchorHTMLAttributes, HTMLAttributes} from "react";
import {TextButton} from "./TextButton";
import Link from "next/link"
import {useAnalytics} from "../../../libs/analytics/useAnalytics";

type TextLinkButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
    analyticsLinkText: string;
};

export const TextLinkButton = ({className, href, analyticsLinkText, children, ...rest}: TextLinkButtonProps) => {
    const { event } = useAnalytics();

    const onClickLink = () => {
        event("Clicking on link", {
            from: window.location.href,
            to: href,
            linkText: analyticsLinkText
        });
    };

    return (
        <Link href={href} {...rest} onClick={onClickLink}>

            <TextButton className={className}>
                {children}
            </TextButton>

        </Link>
    );
}