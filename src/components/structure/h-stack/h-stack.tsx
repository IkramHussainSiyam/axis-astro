import type { PolymorphicProps } from "$/utils/types";
import clsx from "clsx";
import type { ElementType } from "react";
import "./h-stack.css";

type Props<T extends ElementType = "div"> = PolymorphicProps<
  T,
  {
    hidden?: boolean;
    variant?: "default" | "button-wrap" | "button-wrap-full-sm";
  }
>;

/**
 * @param hidden `true | false`.
 * @param tag `"div" | "...Any HTML Tag"`.
 */
export default function HStack<T extends ElementType = "div">({
  hidden = false,
  variant = "default",
  tag,

  children,
  className,

  ...rest
}: Props<T>) {
  const Tag = tag ?? "div";

  if (hidden) {
    return;
  }

  return (
    <Tag
      className={clsx("h-stack", className)}
      data-variant={variant !== "default" ? variant : undefined}
      {...rest}
    >
      {children}
    </Tag>
  );
}
