import type { PolymorphicProps } from "$/utils/types";
import clsx from "clsx";
import type { ElementType } from "react";
import "./eyebrow.css";

type Props<T extends ElementType = "p"> = PolymorphicProps<
  T,
  {
    hidden?: boolean;
  }
>;

/**
 * @param hidden `true | false`.
 * @param tag `string` HTML tag name.
 */
export default function Eyebrow<T extends ElementType = "p">({
  hidden = false,
  tag,

  className,
  children = "Eyebrow Text",

  ...rest
}: Props<T>) {
  const Tag = tag || "p";

  if (hidden) {
    return;
  }

  return (
    <Tag className={clsx("eyebrow", className)} {...rest}>
      {children}
    </Tag>
  );
}
