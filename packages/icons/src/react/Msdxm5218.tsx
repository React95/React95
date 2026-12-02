import React from 'react';
import type { SVGProps } from "react";

const Msdxm5218_16x16_4 = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" shapeRendering="crispEdges" viewBox="0 -0.5 16 16" {...props}><path stroke="#ff0" d="M5 0h1m4 0h1M1 1h1m4 0h1m2 0h1m4 0h1M2 2h2m2 0h4m2 0h2M2 3h1m1 0h2m1 0h1m1 0h1m1 0h1m1 0h1M3 4h2m1 0h1m1 0h1m1 0h1m1 0h1M0 5h1m2 0h1m1 0h1m1 0h1m1 0h1m1 0h1m3 0h1M1 6h2m10 0h2M2 7h1m10 0h1M2 8h1m4 0h2m4 0h1M1 9h3m3 0h1m1 0h1m3 0h2M0 10h1m3 0h1m2 0h2m1 0h1m1 0h1m2 0h1M3 11h1m3 0h2m2 0h1M2 12h1m1 0h1m1 0h1m3 0h1m2 0h1M2 13h2m2 0h4m2 0h2M1 14h1m4 0h1m2 0h1m4 0h1M5 15h1m4 0h1" /><path stroke="olive" d="M5 2h1m4 0h1M3 3h1m8 0h1M2 5h1m10 0h1M7 7h2M3 8h1m8 0h1M4 9h2m4 0h2M2 10h1m3 0h1m2 0h1m3 0h1m-9 1h1m4 0h1m-8 1h1m8 0h1m-8 1h1m4 0h1" /><path stroke="#fff" d="M6 3h1m1 0h1m1 0h1M5 4h1m1 0h1m1 0h1m1 0h1M4 5h1m1 0h1m1 0h1m1 0h1m1 0h1M3 7h1m8 0h1M6 9h1m1 0h1m3 0h1M3 10h1m1 0h1m5 0h1m-8 1h1m0 1h1m3 0h1" /><path stroke="#000" d="M3 6h3m1 0h6M4 7h3m2 0h3M5 8h2m2 0h2m-5 3h1m2 0h1m-3 1h2" /><path stroke="silver" d="M6 6h1" /><path stroke="gray" d="M4 8h1m6 0h1" /></svg>;

export const msdxm5218Data = {
  '16x16_4': Msdxm5218_16x16_4
};

export interface Msdxm5218Props extends SVGProps<SVGSVGElement> {
  /**
   * Icon variant to use.
   **/
  variant?: '16x16_4';
}

const Msdxm5218Component = ({
  variant = '16x16_4',
  ...rest
}: Msdxm5218Props) => {
  const Svg = msdxm5218Data[variant];

  return <Svg {...rest} />;
};

export const Msdxm5218 = React.memo(Msdxm5218Component);
Msdxm5218.displayName = 'Msdxm5218';
