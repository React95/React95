import React from 'react';
import type { SVGProps } from "react";

const Mso5enu1204_32x32_4 = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" shapeRendering="crispEdges" viewBox="0 -0.5 32 32" {...props}><path stroke="#fff" d="M9 1h1m1 0h1M8 2h1m1 0h1m1 0h1m1 0h1M7 3h1m7 0h1M6 4h1m9 0h1M5 5h1M4 6h1m12 0h1M3 7h1" /><path stroke="#ff0" d="M12 1h1M7 2h1m1 0h1m1 0h1m1 0h1M6 3h1m7 0h1M5 4h1m9 0h1M4 5h1M3 6h1m0 1h1M2 8h2M2 9h2m-2 1h2m-2 1h2m-1 1h1" /><path stroke="gray" d="M13 9h1m3 0h1m-6 1h1m5 0h1m-1 4h1m-2 1h1m-2 1h1m-3 1h1" /><path stroke="#000" d="M14 9h3m-4 1h5m-6 1h1m2 0h4m-3 1h3m-3 1h3m-3 1h2m-2 1h1m-2 1h1m-1 1h1m-2 1h1m-2 1h1m3 0h1m-6 1h1m4 0h1m-7 1h7m2 0h3m-13 1h7m3 0h3M9 23h8m3 0h3" /></svg>;

export const mso5enu1204Data = {
  '32x32_4': Mso5enu1204_32x32_4
};

export interface Mso5enu1204Props extends SVGProps<SVGSVGElement> {
  /**
   * Icon variant to use.
   **/
  variant?: '32x32_4';
}

const Mso5enu1204Component = ({
  variant = '32x32_4',
  ...rest
}: Mso5enu1204Props) => {
  const Svg = mso5enu1204Data[variant];

  return <Svg {...rest} />;
};

export const Mso5enu1204 = React.memo(Mso5enu1204Component);
Mso5enu1204.displayName = 'Mso5enu1204';
