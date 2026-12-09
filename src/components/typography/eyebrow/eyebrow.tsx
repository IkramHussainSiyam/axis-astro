import clsx from "clsx";
import type { ComponentProps } from "react";
import "./eyebrow.css";

type Props = ComponentProps<"div"> & {
  hidden?: boolean;
  text: string;
};

/**
 * @param hidden `true | false`.
 * @param text The text to display in the eyebrow component.
 */
export default function Eyebrow({
  hidden = false,
  text = "Eyebrow Text",

  className,

  ...rest
}: Props) {
  if (hidden) {
    return;
  }

  return (
    <div className={clsx("eyebrow_component", className)} {...rest}>
      <div className="eyebrow__marker"></div>
      <p className="eyebrow__text">{text}</p>
    </div>
  );
}
