import { mapInlineStyles } from "$/utils";
import type { PolymorphicProps, ScreenSizes } from "$/utils/types";
import clsx from "clsx";
import type { ElementType } from "react";
import "./grid.css";

type AutoFitProps = {
  variant: "auto-fit" | "auto-fill";
  colsWidth?: number;
  maxCols?: number;

  colCount?: never;
};

type ColumnsProps = {
  variant: "columns";
  colsWidth?: never;
  maxCols?: never;

  colCount?: ScreenSizes<number>;
};

type Props<T extends ElementType = "div"> = PolymorphicProps<
  T,
  {
    hidden?: boolean;
  } & (ColumnsProps | AutoFitProps)
>;

export default function Grid<T extends ElementType = "div">({
  hidden = false,
  variant,
  colsWidth,
  maxCols,
  colCount,
  tag,

  children,
  className,
  style: inlineStyles,

  ...rest
}: Props<T>) {
  const Tag = tag ?? "div";

  const isAutoFill = variant === "auto-fill";
  const isAutoFit = variant === "auto-fit";
  const isColumns = variant === "columns";

  const style = mapInlineStyles(
    {
      "--_cols-width":
        (isAutoFit || isAutoFill) && colsWidth && `${colsWidth}rem`,
      "--_max-cols": (isAutoFit || isAutoFill) && maxCols,

      "--_cols-base": isColumns && colCount?.base,
      "--_cols-lg": isColumns && colCount?.lg,
      "--_cols-md": isColumns && colCount?.md,
      "--_cols-sm": isColumns && colCount?.sm,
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
          grid: isColumns,
          "grid-autofit": isAutoFit,
          "grid-autofill": isAutoFill,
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
