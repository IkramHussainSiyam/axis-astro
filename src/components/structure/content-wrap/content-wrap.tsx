import { cssVars } from "$/utils";
import type { PolymorphicProps, TScreenSizes } from "$/utils/types";
import clsx from "clsx";
import "./content-wrap.css";

type TAlignment = "inherit" | "start" | "center" | "end";

type TTags = "div" | "hgroup" | "header" | "footer";
type Props<T extends TTags = "div"> = PolymorphicProps<
  T,
  {
    hidden?: boolean;
    alignment?: TScreenSizes<TAlignment>;
  }
>;

/**
 * @param hidden `true | false`.
 * @param alignment `"inherit" | "start" | "center" | "end"`.
 * @param tag `"div" | "hgroup" | "header" | "footer"`.
 */
export default function ContentWrap<T extends TTags = "div">({
  hidden = false,
  alignment,
  tag,

  children,
  className,
  style: inlineStyles,

  ...rest
}: Props<T>) {
  const Tag = tag ?? "div";

  const style = cssVars(
    {
      "--_alignment-base": alignment?.base && `${alignment.base}`,
      "--_alignment-lg": alignment?.lg && `${alignment.lg}`,
      "--_alignment-md": alignment?.md && `${alignment.md}`,
      "--_alignment-sm": alignment?.sm && `${alignment.sm}`,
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
