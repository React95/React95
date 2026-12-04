import React from 'react';
import type { SVGProps } from "react";

const Mso5enu1110_32x32_4 = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" shapeRendering="crispEdges" viewBox="0 -0.5 32 32" {...props}><path stroke="gray" d="M16 9h1m1 2h1m-5 3h1m2 0h1m-1 1h1m-5 2h1m-1 1h1m2 0h1" /><path stroke="#000" d="M17 9h2m-6 1h6m-4 1h3m-3 1h3m-3 1h3m-3 1h2m-3 1h3m-3 1h3m-3 1h3m-3 1h2m-2 2h1m0 1h1m4 0h3m-11 1h4m4 0h3m-13 1h7m3 0h3" /><path stroke="#ff0" d="M25 11h1m-1 1h2m-1 1h2m-5 1h1m1 0h1m1 0h2m-8 1h2m1 0h1m1 0h1m1 0h2m-10 1h1m2 0h1m1 0h1m1 0h2m-10 1h1m1 0h2m3 0h2M7 18h1m1 0h1m8 0h1m1 0h1m4 0h2m-15 1h2m1 0h3m1 0h1m5 0h1M9 20h1m1 0h1m1 0h1m1 0h1m1 0h1m-6 1h1m1 0h1" /><path stroke="#fff" d="M25 13h1m-4 1h1m1 0h1m1 0h1m-4 1h1m1 0h1m1 0h1M5 16h1m16 0h1m1 0h1m1 0h1M7 17h1m12 0h1m4 0h1m-9 1h1M8 19h1m1 0h1m3 0h1m3 0h1m-9 1h1m5 0h1m-4 1h1m2 0h1" /></svg>;

export const mso5enu1110Data = {
  '32x32_4': Mso5enu1110_32x32_4
};

export interface Mso5enu1110Props extends SVGProps<SVGSVGElement> {
  /**
   * Icon variant to use.
   **/
  variant?: '32x32_4';
}

const Mso5enu1110Component = ({
  variant = '32x32_4',
  ...rest
}: Mso5enu1110Props) => {
  const Svg = mso5enu1110Data[variant];

  return <Svg {...rest} />;
};

export const Mso5enu1110 = React.memo(Mso5enu1110Component);
Mso5enu1110.displayName = 'Mso5enu1110';
