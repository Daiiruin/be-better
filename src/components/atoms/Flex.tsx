type FlexProps = {
  children: React.ReactNode;
  justify?: "start" | "center" | "end" | "between" | "around";
  align?: "start" | "center" | "end" | "stretch" | "baseline";
  direction?: "row" | "column";
  wrap?: boolean;
  gap?: number;
  style?: React.CSSProperties;
};

export function Flex(props: FlexProps) {
  return (
    <div
      style={{
        ...props.style,
        display: "flex",
        justifyContent:
          props.justify === "start"
            ? "flex-start"
            : props.justify === "center"
            ? "center"
            : props.justify === "end"
            ? "flex-end"
            : props.justify === "between"
            ? "space-between"
            : props.justify === "around"
            ? "space-around"
            : "flex-start",
        alignItems:
          props.align === "start"
            ? "flex-start"
            : props.align === "center"
            ? "center"
            : props.align === "end"
            ? "flex-end"
            : props.align === "stretch"
            ? "stretch"
            : props.align === "baseline"
            ? "baseline"
            : "stretch",
        flexDirection: props.direction || "row",
        flexWrap: props.wrap ? "wrap" : "nowrap",
        gap: props.gap !== undefined ? `${props.gap}px` : undefined,
      }}
    >
      {props.children}
    </div>
  );
}
