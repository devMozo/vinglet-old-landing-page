import classNames from "classnames";
import {ButtonHTMLAttributes, HTMLAttributes} from "react";

export type SolidButtonVariant = "primary" | "secondary";
type SolidButtonTextColorTypes = {
    "default": string;
    hover: string;
    active: string;
}
type SolidButtonBackgroundColorTypes = {
    "default": string;
    hover: string;
    active: string;
}

const solidButtonBackgroundColors: Record<SolidButtonVariant, SolidButtonBackgroundColorTypes> = {
    primary: {
        default: "bg-indigo-500",
        hover: "hover:bg-indigo-600",
        active: "active:bg-indigo-700"
    },
    secondary: {
        default: "bg-gray-200",
        hover: "hover:bg-gray-300",
        active: ""
    }
}

const solidButtonTextColors: Record<SolidButtonVariant, SolidButtonTextColorTypes> = {
    primary: {
        default: "text-white",
        hover: "",
        active: ""
    },
    secondary: {
        default: "text-gray-500",
        hover: "",
        active: "active:text-gray-700"
    }
}

export type SolidButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
    variant: SolidButtonVariant;
};

export const SolidButton = ({className, variant, children, ...rest}: SolidButtonProps) => {
    return <button className={classNames(`
              inline-block
              text-sm 
              md:text-base 
              font-semibold 
              text-center 
              rounded-lg 
              outline-none 
              transition 
              duration-100 
              px-8 
              py-3`,
              Object.values(solidButtonTextColors[variant]).join(" "),
              Object.values(solidButtonBackgroundColors[variant]).join(" "),
              className)} {...rest}>
        {children}
    </button>
}