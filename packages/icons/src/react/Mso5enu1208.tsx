import React from 'react';
import type { SVGProps } from "react";

const Mso5enu1208_32x32_4 = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" shapeRendering="crispEdges" viewBox="0 -0.5 32 32" {...props}><path stroke="#fff" d="M4 5h1M3 7h1M2 8h1m-2 2h1m0 1h1m-2 1h1m0 1h2m21 0h1M4 14h1m-2 1h1m1 0h1m15 0h1m1 0h1m1 0h1M3 16h2m1 0h1m15 0h1m1 0h1M5 17h1m1 0h1m12 0h1m4 0h1M6 18h1m1 0h1m8 0h1m1 0h1M6 19h2m1 0h1m1 0h1m1 0h1m1 0h1m2 0h1m1 0h1M8 20h1m1 0h1m1 0h1m1 0h1m1 0h1m2 0h1m-9 1h1m1 0h1m1 0h1m1 0h1" /><path stroke="#ff0" d="M3 6h1M3 9h1m-2 1h1m0 1h1m21 0h1M2 12h1m22 0h2m-1 1h2M2 14h1m20 0h6M4 15h1m17 0h1m1 0h1m1 0h4M5 16h1m14 0h2m1 0h1m1 0h4M6 17h1m12 0h1m1 0h2m3 0h2M5 18h1m1 0h1m1 0h1m8 0h1m1 0h2m3 0h2M8 19h1m1 0h1m1 0h1m1 0h1m1 0h2m1 0h1m5 0h1M9 20h1m1 0h1m1 0h1m1 0h1m1 0h2m-9 1h1m1 0h1m1 0h1m1 0h1" /><path stroke="gray" d="M13 9h1m3 0h1m-6 1h1m5 0h1m-1 4h1m-2 1h1m-2 1h1m-3 1h1" /><path stroke="#000" d="M14 9h3m-4 1h5m-6 1h1m2 0h4m-3 1h3m-3 1h3m-3 1h2m-2 1h1m-2 1h1m-1 1h1m-2 1h1m5 3h3m-13 1h7m3 0h3M9 23h8m3 0h3" /></svg>;

export const mso5enu1208Data = {
  '32x32_4': Mso5enu1208_32x32_4
};

export interface Mso5enu1208Props extends SVGProps<SVGSVGElement> {
  /**
   * Icon variant to use.
   **/
  variant?: '32x32_4';
}

const Mso5enu1208Component = ({
  variant = '32x32_4',
  ...rest
}: Mso5enu1208Props) => {
  const Svg = mso5enu1208Data[variant];

  return <Svg {...rest} />;
};

export const Mso5enu1208 = React.memo(Mso5enu1208Component);
Mso5enu1208.displayName = 'Mso5enu1208';
