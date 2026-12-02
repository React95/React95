import React from 'react';
import type { SVGProps } from "react";

const Mso5enu1999_32x32_4 = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" shapeRendering="crispEdges" viewBox="0 -0.5 32 32" {...props}><path stroke="#000" d="M8 2h2m6 0h2m6 0h2M8 3h2m6 0h2m6 0h2M10 4h2m4 0h2m4 0h2M10 5h2m4 0h2m4 0h2M4 8h12m4 0h8M4 9h12m4 0h8M2 10h2m8 0h2m4 0h2m8 0h2M2 11h2m8 0h2m4 0h2m8 0h2M0 12h2m4 0h6m4 0h10m4 0h2M0 13h2m4 0h6m4 0h10m4 0h2M0 14h2m2 0h2m20 0h2m2 0h2M0 15h2m2 0h2m20 0h2m2 0h2M0 16h2m4 0h10m4 0h6m4 0h2M0 17h2m4 0h10m4 0h6m4 0h2M2 18h2m8 0h2m4 0h2m8 0h2M2 19h2m8 0h2m4 0h2m8 0h2M4 20h8m4 0h12M4 21h8m4 0h12M8 24h2m4 0h2m4 0h2M8 25h2m4 0h2m4 0h2M6 26h2m6 0h2m6 0h2M6 27h2m6 0h2m6 0h2" /><path stroke="silver" d="M4 10h8m8 0h8M4 11h8m8 0h8M2 12h4m20 0h4M2 13h4m20 0h4M2 14h2m24 0h2M2 15h2m24 0h2M2 16h4m20 0h4M2 17h4m20 0h4M4 18h8m8 0h8M4 19h8m8 0h8" /></svg>;

export const mso5enu1999Data = {
  '32x32_4': Mso5enu1999_32x32_4
};

export interface Mso5enu1999Props extends SVGProps<SVGSVGElement> {
  /**
   * Icon variant to use.
   **/
  variant?: '32x32_4';
}

const Mso5enu1999Component = ({
  variant = '32x32_4',
  ...rest
}: Mso5enu1999Props) => {
  const Svg = mso5enu1999Data[variant];

  return <Svg {...rest} />;
};

export const Mso5enu1999 = React.memo(Mso5enu1999Component);
Mso5enu1999.displayName = 'Mso5enu1999';
