import React from "react";
import Svg, { Circle, Path } from "react-native-svg";

interface ArrowCircleLeftIconProps {
  size?: number;
  color?: string;
}

export function ArrowCircleLeftIcon({ size = 36, color = "#45197D" }: ArrowCircleLeftIconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 36 36" fill="none">
      {/* Vector 1: outer circle — 8.33% inset = 3px → r=15 centered at (18,18) */}
      <Circle cx={18} cy={18} r={15} stroke={color} strokeWidth={2} />
      {/* Vector 2: left-pointing chevron arrow — from (19.9,12.7) to (14.6,18) to (19.9,23.3) */}
      <Path
        d="M19.9 12.7L14.6 18L19.9 23.3"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
