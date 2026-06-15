import React from "react";
import Svg, { Circle, Path, Rect } from "react-native-svg";

interface KeySquareIconProps {
  size?: number;
  color?: string;
}

export function KeySquareIcon({
  size = 24,
  color = "#828282",
}: KeySquareIconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {/* Vector 1: outer rounded square — 8.33% inset all sides = 2px */}
      <Rect
        x={2}
        y={2}
        width={20}
        height={20}
        rx={5}
        stroke={color}
        strokeWidth={1.5}
      />
      {/* Vector 2: circle keyhole — 27.09% inset all sides = 6.5px, so r = 5.5 */}
      <Circle cx={12} cy={12} r={5.5} stroke={color} strokeWidth={1.5} />
      {/* Vector 3: bottom-left notch — vertical line at x≈10, from y≈15.4 downward */}
      <Path
        d="M10 15.5V17"
        stroke={color}
        strokeWidth={1.5}
        strokeLinecap="round"
      />
      {/* Vector 4: right-side horizontal notch — at the keyhole ring, x≈13, y≈10.7 */}
      <Path
        d="M13 12H15"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
      />
    </Svg>
  );
}
