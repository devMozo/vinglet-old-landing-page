import {AnchorHTMLAttributes, HTMLAttributes} from "react";
import {SolidButton, SolidButtonVariant} from "./SolidButton";
import Link from "next/link"
import {useAnalytics} from "../../../libs/analytics/useAnalytics";

type SolidLinkButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
    variant: SolidButtonVariant;
    href: string;
    analyticsLinkText: string;
};

export const SolidLinkButton = ({className, href, variant, analyticsLinkText, children, ...rest}: SolidLinkButtonProps) => {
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

            <SolidButton variant={variant} className={className}>
                {children}
            </SolidButton>

        </Link>
    );
}