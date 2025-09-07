import {AnchorHTMLAttributes, ReactNode} from "react";
import Link from "next/link";
import classNames from "classnames";

import {useAnalytics} from "../../libs/analytics/useAnalytics";

type FooterLinkProps = {
    href: string;
    children: ReactNode;
    analyticLinkText: string;
} & AnchorHTMLAttributes<HTMLAnchorElement>;

const FooterLink = ({
    href,
    children,
    analyticLinkText,
    className,
    ...rest
                    }: FooterLinkProps) => {
    const { event } = useAnalytics();

    const onClickLink = () => {
        event("Clicking on Footer's link", {
            from: window.location.href,
            to: href,
            linkText: analyticLinkText
        });
    };

    return (
        <div>
            <Link
                href={href}
                className={classNames("text-gray-400 hover:text-indigo-500 active:text-indigo-600 transition duration-100", className)}
                {...rest}
                onClick={onClickLink}>

                {children}

            </Link>
        </div>
    );
}

export default FooterLink;