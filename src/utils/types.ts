import type { ComponentPropsWithoutRef, ElementType } from "react";

export type TGeneralSpace =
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
export type TSectionSpace = "none" | "sm" | "md" | "lg" | "header";

export type TScreenSizes<T extends unknown> = {
  base?: T;
  lg?: T;
  md?: T;
  sm?: T;
};

export type PolymorphicProps<
  T extends ElementType,
  Own extends object = Record<never, never>,
> = Own & { tag?: T } & Omit<ComponentPropsWithoutRef<T>, keyof Own | "tag">;
