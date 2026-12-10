import type { PolymorphicProps } from "$/utils/types";
import clsx from "clsx";
import type { ComponentPropsWithRef, ElementType } from "react";
import "./layout.css";

type LayoutProps = {
  hidden?: boolean;
  variant?:
    | "stacked"
    | "stacked-center"
    | "columns"
    | "columns-reverse"
    | "columns-center"
    | "columns-reverse-center"
    | "content-apart";
} & ComponentPropsWithRef<"div">;

/**
 * @param hidden `true | false`.
 * @param variant `"stacked" | "stacked-center" | "columns" | "columns-reverse" | "columns-center" | "columns-reverse-center" | "content-apart"`.
 */
export default function Layout({
  hidden = false,
  variant = "stacked",

  className,
  children,
  style: inlineStyles,

  ...rest
}: LayoutProps) {
  if (hidden) {
    return;
  }

  return (
    <div
      className={clsx("layout", className)}
      data-variant={variant !== "stacked" ? variant : undefined}
      {...rest}
    >
      {children}
    </div>
  );
}

type LayoutCol1Props<T extends ElementType = "div"> = PolymorphicProps<
  T,
  {
    hidden?: boolean;
  }
> &
  ComponentPropsWithRef<"div">;

/**
 * @param hidden `true | false`.
 * @param tag `"div" | "...Any HTML Tag"`.
 */
Layout.Column1 = function LayoutColumn1({
  hidden,
  tag,

  className,
  children,

  ...rest
}: LayoutCol1Props) {
  const Tag = tag ?? "div";

  if (hidden) {
    return;
  }

  return (
    <Tag className={clsx("column-1", className)} {...rest}>
      {children}
    </Tag>
  );
};

type LayoutCol2Props = {
  hidden?: boolean;
} & ComponentPropsWithRef<"div">;

Layout.Column2 = function LayoutColumn2({
  hidden,

  className,
  children,

  ...rest
}: LayoutCol2Props) {
  if (hidden) {
    return;
  }

  return (
    <div className={clsx("column-2", className)} {...rest}>
      {children}
    </div>
  );
};
