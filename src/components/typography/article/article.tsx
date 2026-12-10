import type { PolymorphicProps } from "$/utils/types";
import clsx from "clsx";
import "./article.css";

type AllowedTags = "article" | "div";
type Props<T extends AllowedTags = "article"> = PolymorphicProps<
  T,
  {
    hidden?: boolean;
  }
>;

export default function Article({
  hidden = false,

  tag,
  className,
  children,

  ...rest
}: Props) {
  const Tag = tag ?? "article";

  return (
    <Tag className={clsx("article", className)} {...rest}>
      {children}
    </Tag>
  );
}
