import { cssVars } from "$/utils";
import type { PolymorphicProps, TGeneralSpace } from "$/utils/types";
import clsx from "clsx";
import "./container.css";

type TTag = "div" | "hgroup" | "header" | "footer";
type Props<T extends TTag = "div"> = PolymorphicProps<
  T,
  {
    hidden?: boolean;
    type?: "main" | "full" | "article";
    rowGap?: "inherit" | "none" | TGeneralSpace;
  }
>;

/**
 * @param hidden `true | false`.
 * @param type `"main" | "full" | "article"`.
 * @param rowGap `"inherit" | "none" | "1" - "10"`.
 * @param tag `"div" | "hgroup" | "header" | "footer"`.
 */
export default function Container<T extends TTag = "div">({
  hidden = false,
  type = "main",
  rowGap,
  tag,

  className,
  children,
  style: inlineStyles,

  ...rest
}: Props<T>) {
  const Tag = tag ?? "div";

  const style = cssVars(
    {
      "--_row-gap":
        rowGap &&
        (rowGap === "none"
          ? "0"
          : rowGap === "inherit"
            ? "inherit"
            : `var(--sp-${rowGap})`),
    },
    inlineStyles,
  );

  if (hidden) {
    return;
  }

  return (
    <Tag
      className={clsx(
        {
          container: type === "main",
          "container-full": type === "full",
          "container-article": type === "article",
        },
        className,
      )}
      style={style}
      {...rest}
    >
      {children}
    </Tag>
  );
}
