import { mapInlineStyles } from "$/utils";
import type { PolymorphicProps, ScreenSizes } from "$/utils/types";
import clsx from "clsx";
import type { ElementType } from "react";
import "./content-wrap.css";

type Alignment = "inherit" | "start" | "center" | "end";

type Props<T extends ElementType = "div"> = PolymorphicProps<
  T,
  {
    hidden?: boolean;
    alignment?: ScreenSizes<Alignment>;
  }
>;

/**
 * @param hidden `true | false`.
 * @param alignment `"inherit" | "start" | "center" | "end"`.
 * @param tag `"div" | "hgroup" | "header" | "footer"`.
 */
export default function ContentWrap<T extends ElementType = "div">({
  hidden = false,
  alignment,
  tag,

  children,
  className,
  style: inlineStyles,

  ...rest
}: Props<T>) {
  const Tag = tag ?? "div";

  const style = mapInlineStyles(
    {
      "--_alignment-base": alignment?.base && alignment.base,
      "--_alignment-lg": alignment?.lg && alignment.lg,
      "--_alignment-md": alignment?.md && alignment.md,
      "--_alignment-sm": alignment?.sm && alignment.sm,
    },
    inlineStyles,
  );

  if (hidden) {
    return;
  }

  return (
    <Tag className={clsx("content-wrap", className)} style={style} {...rest}>
      {children}
    </Tag>
  );
}
