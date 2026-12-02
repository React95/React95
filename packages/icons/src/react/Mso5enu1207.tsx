import React from 'react';
import type { SVGProps } from "react";

const Mso5enu1207_32x32_4 = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" shapeRendering="crispEdges" viewBox="0 -0.5 32 32" {...props}><path stroke="#fff" d="M7 2h1M5 4h1M3 6h2M3 8h1M2 9h1m-2 1h1m1 0h1m-2 1h1m-2 1h1m1 0h1m-2 1h1m-1 1h1m1 0h1m-2 1h1m1 0h1m-2 1h1m1 0h1m-2 1h1m1 0h1m-2 1h1m1 0h1m10 0h1M7 19h1m1 0h1m1 0h1m1 0h1m1 0h1m2 0h1m1 0h1M8 20h1m1 0h1m1 0h1m1 0h1m4 0h1m-9 1h1m1 0h1m1 0h1m1 0h1" /><path stroke="#ff0" d="M4 5h1M3 7h1M2 8h1m0 1h1m-2 1h1m0 1h1m-2 1h1m0 1h1m-1 1h1m-2 1h1m1 0h1m17 0h3M3 16h1m1 0h1m15 0h3M4 17h1m1 0h1m13 0h3M5 18h1m1 0h1m1 0h1m8 0h1m1 0h2M6 19h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h2m1 0h1M9 20h1m1 0h1m1 0h1m1 0h4m-9 1h1m1 0h1m1 0h1m1 0h1" /><path stroke="gray" d="M13 9h1m3 0h1m-6 1h1m5 0h1m-1 4h1m-2 1h1m-2 1h1m-3 1h1" /><path stroke="#000" d="M14 9h3m-4 1h5m-6 1h1m2 0h4m-3 1h3m-3 1h3m-3 1h2m-2 1h1m-2 1h1m-1 1h1m-2 1h1m5 3h3m-13 1h7m3 0h3M9 23h8m3 0h3" /></svg>;

export const mso5enu1207Data = {
  '32x32_4': Mso5enu1207_32x32_4
};

export interface Mso5enu1207Props extends SVGProps<SVGSVGElement> {
  /**
   * Icon variant to use.
   **/
  variant?: '32x32_4';
}

const Mso5enu1207Component = ({
  variant = '32x32_4',
  ...rest
}: Mso5enu1207Props) => {
  const Svg = mso5enu1207Data[variant];

  return <Svg {...rest} />;
};

export const Mso5enu1207 = React.memo(Mso5enu1207Component);
Mso5enu1207.displayName = 'Mso5enu1207';
