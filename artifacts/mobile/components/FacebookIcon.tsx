import React from "react";
import Svg, { Path, Rect } from "react-native-svg";

export function FacebookIcon({ size = 24 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path
        fill="#FFFFFF"
        d="M13.5 6H11C10.4 6 10 6.4 10 7V9H13.5L13 12H10V20H7V12H5V9H7V7C7 5.1 8.1 4 10 4H13.5V6Z"
      />
    </Svg>
  );
}
