import classNames from "classnames";
import {ButtonHTMLAttributes} from "react";

export type TextButtonProps = ButtonHTMLAttributes<HTMLButtonElement>;

export const TextButton = ({className, children, ...rest}: TextButtonProps) => {
    return <button className={classNames(`
              text-gray-600 
              hover:text-indigo-500 
              active:text-indigo-700 
              text-lg 
              font-semibold 
              transition 
              duration-100`,
              className)} {...rest}>
        {children}
    </button>
}