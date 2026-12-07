import React from 'react';
import type { SVGProps } from "react";

const Find_16x16_4 = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" shapeRendering="crispEdges" viewBox="0 -0.5 16 16" {...props}><path stroke="#000" d="M3 2h3m3 0h3M3 3h1m1 0h1m3 0h1m1 0h1M3 4h3m3 0h3M2 5h5m1 0h5M2 6h1m1 0h3m1 0h1m1 0h3M1 7h13M0 8h2m1 0h3m1 0h2m1 0h5M0 9h2m1 0h3m1 0h2m1 0h5M1 10h1m1 0h6m1 0h5M0 11h7m1 0h7M0 12h1m1 0h3m5 0h1m1 0h3M0 13h1m1 0h3m5 0h1m1 0h3M0 14h5m5 0h5" /><path stroke="silver" d="M4 3h1m5 0h1M3 6h1m5 0h1M2 8h1m3 0h1m2 0h1M2 9h1m3 0h1m2 0h1m-8 1h1m6 0h1m-9 2h1m9 0h1M1 13h1m9 0h1" /></svg>;
const Find_24x24_4 = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" shapeRendering="crispEdges" viewBox="0 -0.5 24 24" {...props}><path stroke="#000" d="M7 6h3m3 0h3M7 7h1m1 0h1m3 0h1m1 0h1M7 8h3m3 0h3M6 9h5m1 0h5M6 10h1m1 0h3m1 0h1m1 0h3M5 11h13M4 12h2m1 0h3m1 0h2m1 0h5M4 13h2m1 0h3m1 0h2m1 0h5M4 14h2m1 0h6m1 0h5M4 15h7m1 0h7M4 16h1m1 0h3m5 0h1m1 0h3M4 17h1m1 0h3m5 0h1m1 0h3M4 18h5m5 0h5" /><path stroke="silver" d="M8 7h1m5 0h1m-8 3h1m5 0h1m-8 2h1m3 0h1m2 0h1m-8 1h1m3 0h1m2 0h1m-8 1h1m6 0h1m-9 2h1m9 0h1M5 17h1m9 0h1" /></svg>;

export const findData = {
  '16x16_4': Find_16x16_4,
  '24x24_4': Find_24x24_4
};

export interface FindProps extends SVGProps<SVGSVGElement> {
  /**
   * Icon variant to use.
   **/
  variant?: '16x16_4' | '24x24_4';
}

const FindComponent = ({
  variant = '16x16_4',
  ...rest
}: FindProps) => {
  const Svg = findData[variant];

  return <Svg {...rest} />;
};

export const Find = React.memo(FindComponent);
Find.displayName = 'Find';
