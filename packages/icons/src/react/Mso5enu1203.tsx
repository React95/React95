import React from 'react';
import type { SVGProps } from "react";

const Mso5enu1203_32x32_4 = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" shapeRendering="crispEdges" viewBox="0 -0.5 32 32" {...props}><path stroke="#ff0" d="M11 1h2M7 2h2m1 0h2m1 0h1M6 3h2m6 0h1M6 4h1m8 0h1" /><path stroke="#fff" d="M12 2h1m1 0h1m0 1h1m0 1h1m0 2h1" /><path stroke="gray" d="M13 9h1m3 0h1m-6 1h1m5 0h1m-1 4h1m-2 1h1m-2 1h1m-3 1h1" /><path stroke="#000" d="M14 9h3m-4 1h5m-6 1h1m2 0h4m-3 1h3m-3 1h3m-3 1h2m-2 1h1m-2 1h1m-1 1h1m-2 1h1m-2 1h1m3 0h1m-6 1h1m4 0h1m-7 1h7m2 0h3m-13 1h7m3 0h3M9 23h8m3 0h3" /></svg>;

export const mso5enu1203Data = {
  '32x32_4': Mso5enu1203_32x32_4
};

export interface Mso5enu1203Props extends SVGProps<SVGSVGElement> {
  /**
   * Icon variant to use.
   **/
  variant?: '32x32_4';
}

const Mso5enu1203Component = ({
  variant = '32x32_4',
  ...rest
}: Mso5enu1203Props) => {
  const Svg = mso5enu1203Data[variant];

  return <Svg {...rest} />;
};

export const Mso5enu1203 = React.memo(Mso5enu1203Component);
Mso5enu1203.displayName = 'Mso5enu1203';
