import React from 'react';
import type { SVGProps } from "react";

const Msdxm5292_16x16_4 = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" shapeRendering="crispEdges" viewBox="0 -0.5 16 16" {...props}><path stroke="#ff0" d="M5 8h1m4 0h1M1 9h1m4 0h1m2 0h1m4 0h1M2 10h2m2 0h4m2 0h2M2 11h1m2 0h1m1 0h1m1 0h1m1 0h1m1 0h1M4 12h1m1 0h1m1 0h1m1 0h1m1 0h1M0 13h1m2 0h1m1 0h1m1 0h1m1 0h1m1 0h1m3 0h1M1 14h2m1 0h1m1 0h1m1 0h1m1 0h1m1 0h3M2 15h12" /><path stroke="olive" d="M5 10h1m4 0h1m-8 1h1m8 0h1M2 13h1m10 0h1" /><path stroke="#fff" d="M6 11h1m1 0h1m1 0h1m-6 1h1m1 0h1m1 0h1m1 0h1m-8 1h1m1 0h1m1 0h1m1 0h1m1 0h1M3 14h1m1 0h1m1 0h1m1 0h1m1 0h1" /></svg>;

export const msdxm5292Data = {
  '16x16_4': Msdxm5292_16x16_4
};

export interface Msdxm5292Props extends SVGProps<SVGSVGElement> {
  /**
   * Icon variant to use.
   **/
  variant?: '16x16_4';
}

const Msdxm5292Component = ({
  variant = '16x16_4',
  ...rest
}: Msdxm5292Props) => {
  const Svg = msdxm5292Data[variant];

  return <Svg {...rest} />;
};

export const Msdxm5292 = React.memo(Msdxm5292Component);
Msdxm5292.displayName = 'Msdxm5292';
