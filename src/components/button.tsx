import { cva, type VariantProps } from "class-variance-authority";
import type React from "react";
import { Text } from "./text";
const plusIcon = "Plus-Regular.png"

export const buttonVariants = cva("flex items-center justify-center cursor-pointer transition rounded-lg group gap-2",{
    variants:{
        variant:{
            primary:"bg-pink-300 hover:bg-pink-400"
        },
        size:{
            md:"h-14 py-4 px-5"
        },
        disabled:{
            true:"opacity-50 pointer-events-none"
        }
    },
    defaultVariants:{
        variant:"primary",
        size:"md",
        disabled: false
    }
})


interface ButtonProps extends Omit<React.ComponentProps<"button">, "size" | "disabled">, VariantProps<typeof buttonVariants> {

}

export function Button({
    className,
    variant,
    size,
    disabled,
    children,
    ...rest
}:ButtonProps){
    return(
        <button className={buttonVariants({ variant, size, disabled, className })} {...rest}>
            <Text>
                {children}
            </Text>
            <img src={plusIcon} alt="" />
        </button>
    )
}