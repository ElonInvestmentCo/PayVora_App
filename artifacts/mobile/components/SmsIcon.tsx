import React from "react";
import Svg, { Path, Rect } from "react-native-svg";

interface SmsIconProps {
  size?: number;
  color?: string;
}

export function SmsIcon({ size = 24, color = "#828282" }: SmsIconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {/* Vector 1: envelope body — 8.33%=2px inset horizontally, 14.58%=3.5px inset vertically */}
      <Rect
        x={2}
        y={3.5}
        width={20}
        height={17}
        rx={3}
        stroke={color}
        strokeWidth={1.5}
      />
      {/* Vector 2: V-fold chevron — x: 7→17, peak at y≈12 */}
      <Path
        d="M7 9L12 12.12L17 9"
        stroke={color}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
