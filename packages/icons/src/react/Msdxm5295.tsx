import React from 'react';
import type { SVGProps } from "react";

const Msdxm5295_16x16_4 = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" shapeRendering="crispEdges" viewBox="0 -0.5 16 16" {...props}><path stroke="red" d="M6 1h5M4 2h9M3 3h11M2 4h3m1 0h5m1 0h3M2 5h2m3 0h3m3 0h2M1 6h4m3 0h1m3 0h4M1 7h5m5 0h5M1 8h6m3 0h6M1 9h5m5 0h5M1 10h4m3 0h1m3 0h4M2 11h2m3 0h3m3 0h2M2 12h3m1 0h5m1 0h3M3 13h11M4 14h9m-7 1h5" /><path stroke="#fff" d="M5 4h1m5 0h1M4 5h3m3 0h3M5 6h3m1 0h3M6 7h5M7 8h3M6 9h5m-6 1h3m1 0h3m-8 1h3m3 0h3m-8 1h1m5 0h1" /></svg>;

export const msdxm5295Data = {
  '16x16_4': Msdxm5295_16x16_4
};

export interface Msdxm5295Props extends SVGProps<SVGSVGElement> {
  /**
   * Icon variant to use.
   **/
  variant?: '16x16_4';
}

const Msdxm5295Component = ({
  variant = '16x16_4',
  ...rest
}: Msdxm5295Props) => {
  const Svg = msdxm5295Data[variant];

  return <Svg {...rest} />;
};

export const Msdxm5295 = React.memo(Msdxm5295Component);
Msdxm5295.displayName = 'Msdxm5295';
