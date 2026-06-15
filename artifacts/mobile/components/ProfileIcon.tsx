import React from "react";
import Svg, { Circle, Path } from "react-native-svg";

interface ProfileIconProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
}

export function ProfileIcon({ size = 24, color = "#828282", strokeWidth = 1.5 }: ProfileIconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle
        cx="12"
        cy="6.44"
        r="4.44"
        stroke={color}
        strokeWidth={strokeWidth}
      />
      <Path
        d="M5.34 22C5.34 17.81 8.34 14.44 12 14.44C15.66 14.44 18.66 17.81 18.66 22"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </Svg>
  );
}
