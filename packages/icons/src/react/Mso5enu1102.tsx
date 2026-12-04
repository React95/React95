import React from 'react';
import type { SVGProps } from "react";

const Mso5enu1102_32x32_4 = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" shapeRendering="crispEdges" viewBox="0 -0.5 32 32" {...props}><path stroke="#ff0" d="M13 3h3m-1 1h1" /><path stroke="#fff" d="M16 4h1m0 2h1" /><path stroke="gray" d="M16 9h1m1 2h1m-5 3h1m2 0h1m-1 1h1m-5 2h1m-1 1h1m2 0h1m-1 1h1" /><path stroke="#000" d="M17 9h2m-6 1h6m-4 1h3m-3 1h3m-3 1h3m-3 1h2m-3 1h3m-3 1h3m-3 1h3m-3 1h2m-3 1h3m-3 1h3m-3 1h3m4 0h3m-11 1h4m4 0h3m-13 1h7m3 0h3" /></svg>;

export const mso5enu1102Data = {
  '32x32_4': Mso5enu1102_32x32_4
};

export interface Mso5enu1102Props extends SVGProps<SVGSVGElement> {
  /**
   * Icon variant to use.
   **/
  variant?: '32x32_4';
}

const Mso5enu1102Component = ({
  variant = '32x32_4',
  ...rest
}: Mso5enu1102Props) => {
  const Svg = mso5enu1102Data[variant];

  return <Svg {...rest} />;
};

export const Mso5enu1102 = React.memo(Mso5enu1102Component);
Mso5enu1102.displayName = 'Mso5enu1102';
