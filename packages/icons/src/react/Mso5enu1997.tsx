import React from 'react';
import type { SVGProps } from "react";

const Mso5enu1997_32x32_4 = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" shapeRendering="crispEdges" viewBox="0 -0.5 32 32" {...props}><path stroke="#000" d="M4 8h10m4 0h10M4 9h10m4 0h10M2 10h2m10 0h4m10 0h2M2 11h2m10 0h4m10 0h2M0 12h2m4 0h20m4 0h2M0 13h2m4 0h20m4 0h2M0 14h2m2 0h2m2 0h2m12 0h2m2 0h2m2 0h2M0 15h2m2 0h2m2 0h2m12 0h2m2 0h2m2 0h2M0 16h2m4 0h20m4 0h2M0 17h2m4 0h20m4 0h2M2 18h2m10 0h4m10 0h2M2 19h2m10 0h4m10 0h2M4 20h10m4 0h10M4 21h10m4 0h10" /><path stroke="silver" d="M4 10h10m4 0h10M4 11h10m4 0h10M2 12h4m20 0h4M2 13h4m20 0h4M2 14h2m6 0h12m6 0h2M2 15h2m6 0h12m6 0h2M2 16h4m20 0h4M2 17h4m20 0h4M4 18h10m4 0h10M4 19h10m4 0h10" /></svg>;

export const mso5enu1997Data = {
  '32x32_4': Mso5enu1997_32x32_4
};

export interface Mso5enu1997Props extends SVGProps<SVGSVGElement> {
  /**
   * Icon variant to use.
   **/
  variant?: '32x32_4';
}

const Mso5enu1997Component = ({
  variant = '32x32_4',
  ...rest
}: Mso5enu1997Props) => {
  const Svg = mso5enu1997Data[variant];

  return <Svg {...rest} />;
};

export const Mso5enu1997 = React.memo(Mso5enu1997Component);
Mso5enu1997.displayName = 'Mso5enu1997';
