import React from 'react';
import type { SVGProps } from "react";

const Msdxm5217_16x16_4 = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" shapeRendering="crispEdges" viewBox="0 -0.5 16 16" {...props}><path stroke="#ff0" d="M5 0h1m4 0h1M1 1h1m4 0h1m2 0h1m4 0h1M2 2h2m2 0h4m2 0h2M2 3h1m1 0h2m1 0h1m1 0h1m1 0h1m1 0h1M3 4h2m1 0h1m1 0h1m1 0h1m1 0h1M0 5h1m2 0h3m1 0h1m1 0h1m1 0h1m3 0h1M1 6h2m3 0h3m1 0h1m1 0h3M3 7h1m4 0h2m1 0h1m1 0h1M4 8h1m2 0h1m1 0h2m1 0h2M5 9h1m4 0h2m1 0h2m-6 1h1m2 0h1m2 0h1M3 11h1m7 0h1m-6 1h1m5 0h1" /><path stroke="olive" d="M5 2h1m4 0h1M3 3h1m8 0h1M2 5h1m10 0h1m-1 5h1" /><path stroke="#fff" d="M6 3h1m1 0h1m1 0h1M5 4h1m1 0h1m1 0h1m1 0h1M6 5h1m1 0h1m1 0h1m1 0h1M9 6h1m1 0h1m-2 1h1m1 0h1M6 8h1m4 0h1M7 9h2m3 0h1M2 10h1m7 2h1m2 1h1" /><path stroke="gray" d="M3 6h3M2 7h1m3 0h2M1 8h1m6 0h1M1 9h3m5 0h1M0 10h1m2 0h2m5 0h2M0 11h2m2 0h3m5 0h2M0 12h1m1 0h1m1 0h2m1 0h2m4 0h2M0 13h2m1 0h2m1 0h1m1 0h1m1 0h2m2 0h2M0 14h8m1 0h4m1 0h2M2 15h12" /><path stroke="silver" d="M4 7h2M2 8h2m1 0h1M4 9h1m1 0h1m-6 1h1m3 0h4m-7 1h1m4 0h4M1 12h1m1 0h1m5 0h1m1 0h1M2 13h1m2 0h1m1 0h1m1 0h1m2 0h1m-5 1h1m4 0h1" /></svg>;

export const msdxm5217Data = {
  '16x16_4': Msdxm5217_16x16_4
};

export interface Msdxm5217Props extends SVGProps<SVGSVGElement> {
  /**
   * Icon variant to use.
   **/
  variant?: '16x16_4';
}

const Msdxm5217Component = ({
  variant = '16x16_4',
  ...rest
}: Msdxm5217Props) => {
  const Svg = msdxm5217Data[variant];

  return <Svg {...rest} />;
};

export const Msdxm5217 = React.memo(Msdxm5217Component);
Msdxm5217.displayName = 'Msdxm5217';
