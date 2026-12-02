import React from 'react';
import type { SVGProps } from "react";

const Mso5enu1209_32x32_4 = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" shapeRendering="crispEdges" viewBox="0 -0.5 32 32" {...props}><path stroke="gray" d="M13 9h1m3 0h1m-6 1h1m5 0h1m-1 4h1m-2 1h1m-2 1h1m-3 1h1" /><path stroke="#000" d="M14 9h3m-4 1h5m-6 1h1m2 0h4m-3 1h3m-3 1h3m-3 1h2m-2 1h1m-2 1h1m-1 1h1m-2 1h1m-3 2h1m7 1h3m-13 1h7m3 0h3M9 23h8m3 0h3" /><path stroke="#ff0" d="M2 10h1m22 1h1M2 12h1m22 0h2M3 13h1m22 0h2m-5 1h1m1 0h4M3 15h2m16 0h2m1 0h1m1 0h4M6 16h1m13 0h2m1 0h1m1 0h4M4 17h2m1 0h1m11 0h1m2 0h1m3 0h2M9 18h1m8 0h1m1 0h2m3 0h2M6 19h2m2 0h1m1 0h2m1 0h1m1 0h1m1 0h1m5 0h1M8 20h1m2 0h1m1 0h1m1 0h2m1 0h1m-9 1h1m1 0h1m1 0h1m2 0h1" /><path stroke="#fff" d="M2 11h1m22 2h1M2 14h1m1 0h1m19 0h1m-2 1h1m1 0h1M3 16h1m1 0h1m16 0h1m1 0h1M6 17h1m13 0h2m3 0h1M5 18h1m1 0h1m11 0h1M8 19h1m5 0h1m1 0h1m1 0h1m1 0h1M9 20h2m3 0h1m2 0h1m1 0h1m-9 1h1m1 0h1m1 0h2" /></svg>;

export const mso5enu1209Data = {
  '32x32_4': Mso5enu1209_32x32_4
};

export interface Mso5enu1209Props extends SVGProps<SVGSVGElement> {
  /**
   * Icon variant to use.
   **/
  variant?: '32x32_4';
}

const Mso5enu1209Component = ({
  variant = '32x32_4',
  ...rest
}: Mso5enu1209Props) => {
  const Svg = mso5enu1209Data[variant];

  return <Svg {...rest} />;
};

export const Mso5enu1209 = React.memo(Mso5enu1209Component);
Mso5enu1209.displayName = 'Mso5enu1209';
