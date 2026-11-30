export const gapVariant = {
  rowGap: {
    inherit: "gap-row-inherit",
    none: "gap-row-0",

    "1": "gap-row-1",
    "2": "gap-row-2",
    "3": "gap-row-3",
    "4": "gap-row-4",
    "5": "gap-row-5",
    "6": "gap-row-6",
    "7": "gap-row-7",
    "8": "gap-row-8",
    "9": "gap-row-9",
    "10": "gap-row-10",
  },
  colGap: {
    inherit: "gap-col-inherit",
    none: "gap-col-0",

    "1": "gap-col-1",
    "2": "gap-col-2",
    "3": "gap-col-3",
    "4": "gap-col-4",
    "5": "gap-col-5",
    "6": "gap-col-6",
    "7": "gap-col-7",
    "8": "gap-col-8",
    "9": "gap-col-9",
    "10": "gap-col-10",
  },
} as const;

export const marginVariant = {
  marginBlockStart: {
    none: "mbs-0",

    "1": "mbs-1",
    "2": "mbs-2",
    "3": "mbs-3",
    "4": "mbs-4",
    "5": "mbs-5",
    "6": "mbs-6",
    "7": "mbs-7",
    "8": "mbs-8",
    "9": "mbs-9",
    "10": "mbs-10",
  },
  marginBlockEnd: {
    none: "mbe-0",

    "1": "mbe-1",
    "2": "mbe-2",
    "3": "mbe-3",
    "4": "mbe-4",
    "5": "mbe-5",
    "6": "mbe-6",
    "7": "mbe-7",
    "8": "mbe-8",
    "9": "mbe-9",
    "10": "mbe-10",
  },
} as const;

export const textStyleVariant = {
  textStyle: {
    inherit: "",

    main: "text-style-main",
    sm: "text-style-sm",
    md: "text-style-md",
    lg: "text-style-lg",

    h1: "text-style-h1",
    h2: "text-style-h2",
    h3: "text-style-h3",
    h4: "text-style-h4",
    h5: "text-style-h5",
    h6: "text-style-h6",

    display: "text-style-display",
  },
} as const;
