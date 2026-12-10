import { cssVars } from "$/utils";
import type { PolymorphicProps } from "$/utils/types";
import clsx from "clsx";
import "./text.css";

type TTags =
  | "h1"
  | "h2"
  | "h3"
  | "h4"
  | "h5"
  | "h6"
  | "p"
  | "span"
  | "strong"
  | "em"
  | "div";

type TextStyle =
  | "inherit"
  | "lg"
  | "md"
  | "sm"
  | "display"
  | "h1"
  | "h2"
  | "h3"
  | "h4"
  | "h5"
  | "h6";

type Props<T extends TTags = "p"> = PolymorphicProps<
  T,
  {
    hidden?: boolean;
    textStyle?: TextStyle;
    maxWidth?: number;
    highlightBold?: boolean;
  }
>;

/**
 * @param hidden `true | false`.
 * @param textStyle `"inherit" | "lg" | "md" | "sm" | "display" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6"`.
 * @param maxWidth `number` calculated in ch units.
 * @param highlightBold `true | false`.
 * @param tag `string` HTML tag name.
 */
export default function Text<T extends TTags = "p">({
  hidden = false,
  textStyle = "md",
  maxWidth,
  highlightBold = false,
  tag,

  className,
  children,
  style: inlineStyle,

  ...rest
}: Props<T>) {
  const Tag = tag ?? "p";

  const style = cssVars(
    {
      "--_mw": maxWidth && maxWidth > 0 && `${maxWidth}ch`,
    },
    inlineStyle,
  );

  if (hidden) {
    return;
  }

  return (
    <Tag
      className={clsx(
        "text",
        {
          "highlight-bold": highlightBold,
        },
        className,
      )}
      data-text-style={textStyle !== "inherit" ? textStyle : undefined}
      style={style}
      {...rest}
    >
      {children}
    </Tag>
  );
}
