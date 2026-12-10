type CSSVars = Record<`--${string}`, string | number>;
type StyleInput = React.CSSProperties & CSSVars;

export function mapInlineStyles(
  vars: Record<string, string | number | false | null | undefined>,
  extra?: React.CSSProperties,
): StyleInput | undefined {
  const entries = Object.entries(vars).filter(
    ([, v]) => v !== false && v != null && v !== "",
  );
  if (!entries.length && !extra) return undefined;
  return { ...Object.fromEntries(entries), ...extra } as StyleInput;
}
