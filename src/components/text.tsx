import type { ReactNode, ElementType } from "react";
import { cva, type VariantProps } from "class-variance-authority";

export const textVariants = cva("font-sans text-gray-400", {
  variants: {
    variant: {
      "body-sm-bold": "text-sm leading-5 font-semibold",
      "body-md": "text-base leading-6 font-normal",
      "body-md-bold": "text-base leading-6 font-semibold",
    },
  },
  defaultVariants: {
    variant: "body-md",
  },
});

interface TextProps extends VariantProps<typeof textVariants> {
  children: ReactNode;
  as?: ElementType;
  className?: string;
}

export function Text({
  children,
  as: Component = "span",
  variant,
  className,
}: TextProps) {
  return (
    <Component className={textVariants({ variant, className })}>
      {children}
    </Component>
  );
}
