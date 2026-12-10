import { mapInlineStyles } from "$/utils";
import { type GeneralSpace, type SectionSpace } from "$/utils/types";
import clsx from "clsx";
import type { ComponentPropsWithRef } from "react";
import "./section.css";

type Props = ComponentPropsWithRef<"section"> & {
  hidden?: boolean;
  theme?: "light" | "dark" | "brand";
  spaceTop?: SectionSpace;
  spaceBottom?: SectionSpace;
  fullHeight?: boolean;
  rowGap?: "inherit" | "none" | GeneralSpace;
};

/**
 * @param hidden `true | false`.
 * @param theme `"light" | "dark" | "brand"`.
 * @param spaceTop `"none" | "sm" | "md" | "lg" | "nav"`.
 * @param spaceBottom `"none" | "sm" | "md" | "lg" | "nav"`.
 * @param fullHeight `true | false`.
 * @param rowGap `"inherit" | "none" | "1" - "10"`.
 */
export default function Section({
  hidden = false,
  theme,
  spaceTop,
  spaceBottom,
  fullHeight = false,
  rowGap,

  className,
  style: inlineStyles,
  children,

  ...rest
}: Props) {
  const style = mapInlineStyles(
    {
      "--_space-top":
        spaceTop && (spaceTop === "none" ? "0" : `var(--sp-sec-${spaceTop})`),
      "--_space-bottom":
        spaceBottom &&
        (spaceBottom === "none" ? "0" : `var(--sp-sec-${spaceBottom})`),
      "--_row-gap":
        rowGap &&
        (rowGap === "none"
          ? "0"
          : rowGap === "inherit"
            ? "inherit"
            : `var(--sp-${rowGap})`),
      "--_height": fullHeight && "100svh",
    },
    inlineStyles,
  );

  if (hidden) {
    return;
  }

  return (
    <section
      className={clsx("section", className)}
      data-theme={theme}
      style={style}
      {...rest}
    >
      {children}
    </section>
  );
}
