import { marginVariant } from "$/utils/globalVariants";
import type { PolymorphicProps } from "$/utils/types";
import { cva, type VariantProps } from "class-variance-authority";
import clsx from "clsx";
import "./button-wrapper.css";

const buttonWrapperVariants = cva("button-wrapper", {
  variants: {
    ...marginVariant,
  },
});

type TTag = "div" | "footer";
type Props<T extends TTag = "div"> = PolymorphicProps<
  T,
  {
    hidden?: boolean;
  }
> &
  VariantProps<typeof buttonWrapperVariants>;

/**
 * @param hidden `true | false`.
 * @param marginBlockStart `"none" | "1" - "10"`.
 * @param marginBlockEnd `"none" | "1" - "10"`.
 * @param tag `"div" | "footer"`.
 */
export default function ButtonWrapper({
  hidden = false,
  marginBlockStart,
  marginBlockEnd,
  tag,

  className,
  children,

  ...rest
}: Props) {
  const Tag = tag ?? "div";

  if (hidden) {
    return;
  }

  return (
    <Tag
      className={clsx(
        buttonWrapperVariants({ marginBlockStart, marginBlockEnd, className }),
      )}
      {...rest}
    >
      {children}
    </Tag>
  );
}
