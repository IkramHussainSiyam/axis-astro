import type { PolymorphicProps } from "$/utils/types";
import clsx from "clsx";
import { Check } from "lucide-react";
import type { ComponentProps, ElementType } from "react";
import "./list.css";

type ListProps<T extends ElementType = "ul"> = PolymorphicProps<
  T,
  {
    hidden?: boolean;
  }
>;

/**
 * @param hidden `true | false`.
 * @param tag `"ul" | "ol"`.
 */
export default function List<T extends ElementType = "ul">({
  hidden = false,
  tag,
  className,
  children,
  ...rest
}: ListProps<T>) {
  const Tag = tag || "ul";

  if (hidden) {
    return;
  }

  return (
    <Tag className={clsx("list_component", className)} {...rest}>
      {children}
    </Tag>
  );
}

type ListItemProps = ComponentProps<"li"> & {
  hidden?: boolean;
};

List.Item = function ListItem({
  hidden = false,
  className,
  children,
  ...rest
}: ListItemProps) {
  return (
    <li className={clsx("list__item", className)} {...rest}>
      {children}
    </li>
  );
};

type ListItemIconProps = ComponentProps<"div"> & {
  hidden?: boolean;
};

List.Icon = function ListIcon({
  hidden = false,
  className,
  children,
  ...rest
}: ListItemIconProps) {
  return (
    <div className={clsx("icon", className)} {...rest}>
      {children || <Check />}
    </div>
  );
};
