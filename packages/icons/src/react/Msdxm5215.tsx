import React from 'react';
import type { SVGProps } from "react";

const Msdxm5215_16x16_4 = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" shapeRendering="crispEdges" viewBox="0 -0.5 16 16" {...props}><path stroke="gray" d="M5 0h3M4 1h1m3 0h1m2 0h3M3 2h5m1 0h3m2 0h1M2 3h1m4 0h2m2 0h2m2 0h1M1 4h2m1 0h2m3 0h1m2 0h2m1 0h1M1 5h6m1 0h1m1 0h2m2 0h2M0 6h1m2 0h3m1 0h1m4 0h1m1 0h1M0 7h2m2 0h1m1 0h1m4 0h1m1 0h1M0 8h3m1 0h1m8 0h2M0 9h2m1 0h1m8 0h1m1 0h2M0 10h3m6 0h3m1 0h3M2 11h2m8 0h2" /><path stroke="silver" d="M5 1h2m1 1h1m3 0h1M3 3h3m3 0h1m3 0h1M3 4h1m2 0h2m2 0h1m3 0h1M7 5h1m4 0h1M1 6h1m4 0h1m1 0h3m2 0h1M2 7h1m2 0h1M3 8h1m8 0h1M2 9h1m8 0h1m1 0h1m-2 1h1" /><path stroke="#fff" d="M7 1h1m5 1h1M6 3h1m3 0h1m3 0h1M8 4h1m2 0h1M9 5h1m3 0h1M2 6h1m8 0h1M3 7h1m8 0h1" /><path stroke="#000" d="M7 7h4M5 8h2m4 0h1M4 9h1m4 0h2m-8 1h1m4 0h1" /><path stroke="#ff0" d="M7 8h4M5 9h4m-5 1h4m-2 1h5m-6 1h4m-5 1h3m-4 1h2m-3 1h1" /><path stroke="#0ff" d="M0 12h1m14 0h1M2 13h1m10 0h1m-4 1h1M0 15h1m4 0h1m2 0h1m2 0h1m2 0h1" /></svg>;

export const msdxm5215Data = {
  '16x16_4': Msdxm5215_16x16_4
};

export interface Msdxm5215Props extends SVGProps<SVGSVGElement> {
  /**
   * Icon variant to use.
   **/
  variant?: '16x16_4';
}

const Msdxm5215Component = ({
  variant = '16x16_4',
  ...rest
}: Msdxm5215Props) => {
  const Svg = msdxm5215Data[variant];

  return <Svg {...rest} />;
};

export const Msdxm5215 = React.memo(Msdxm5215Component);
Msdxm5215.displayName = 'Msdxm5215';
