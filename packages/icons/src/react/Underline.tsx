import React from 'react';
import type { SVGProps } from "react";

const Underline_16x16_4 = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" shapeRendering="crispEdges" viewBox="0 -0.5 16 16" {...props}><path stroke="#000" d="M3 3h4m1 0h4M4 4h2m3 0h2M4 5h2m3 0h2M4 6h2m3 0h2M4 7h2m3 0h2M4 8h2m3 0h2M4 9h2m3 0h2m-7 1h2m3 0h2m-6 1h5m-7 2h9" /></svg>;
const Underline_24x24_4 = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" shapeRendering="crispEdges" viewBox="0 -0.5 24 24" {...props}><path stroke="#000" d="M5 5h6m1 0h6M6 6h3m5 0h3M6 7h3m5 0h3M6 8h3m5 0h3M6 9h3m5 0h3M6 10h3m5 0h3M6 11h3m5 0h3M6 12h3m5 0h3M6 13h3m5 0h3M6 14h3m5 0h3M6 15h3m5 0h3M7 16h3m3 0h3m-8 1h7M5 20h13M5 21h13" /></svg>;

export const underlineData = {
  '16x16_4': Underline_16x16_4,
  '24x24_4': Underline_24x24_4
};

export interface UnderlineProps extends SVGProps<SVGSVGElement> {
  /**
   * Icon variant to use.
   **/
  variant?: '16x16_4' | '24x24_4';
}

const UnderlineComponent = ({
  variant = '16x16_4',
  ...rest
}: UnderlineProps) => {
  const Svg = underlineData[variant];

  return <Svg {...rest} />;
};

export const Underline = React.memo(UnderlineComponent);
Underline.displayName = 'Underline';
