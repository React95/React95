import React from 'react';
import type { SVGProps } from "react";

const Center_16x16_4 = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" shapeRendering="crispEdges" viewBox="0 -0.5 16 16" {...props}><path stroke="#000" d="M5 2h5M2 4h11M4 6h7M2 8h11m-8 2h5m-8 2h11" /></svg>;
const Center_24x24_4 = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" shapeRendering="crispEdges" viewBox="0 -0.5 24 24" {...props}><path stroke="#000" d="M5 4h13M2 6h19M4 8h15M2 10h19M6 12h11M2 14h19M4 16h15M2 18h19M6 20h11" /></svg>;

export const centerData = {
  '16x16_4': Center_16x16_4,
  '24x24_4': Center_24x24_4
};

export interface CenterProps extends SVGProps<SVGSVGElement> {
  /**
   * Icon variant to use.
   **/
  variant?: '16x16_4' | '24x24_4';
}

const CenterComponent = ({
  variant = '16x16_4',
  ...rest
}: CenterProps) => {
  const Svg = centerData[variant];

  return <Svg {...rest} />;
};

export const Center = React.memo(CenterComponent);
Center.displayName = 'Center';
