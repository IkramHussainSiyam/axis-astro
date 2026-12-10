import type { ComponentProps, ElementType } from "react";

export type GeneralSpace =
  | "1"
  | "2"
  | "3"
  | "4"
  | "5"
  | "6"
  | "7"
  | "8"
  | "9"
  | "10";
export type SectionSpace = "none" | "sm" | "md" | "lg" | "header";

export type ScreenSizes<T extends unknown> = {
  base?: T;
  lg?: T;
  md?: T;
  sm?: T;
};

export type PolymorphicProps<
  Tag extends ElementType,
  OwnProps extends object = Record<never, never>,
> = OwnProps & { tag?: Tag } & Omit<
    ComponentProps<Tag>,
    keyof OwnProps | "tag"
  >;
