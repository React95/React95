import React from 'react';
import type { SVGProps } from "react";

const Mso5enu108_32x32_4 = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" shapeRendering="crispEdges" viewBox="0 -0.5 32 32" {...props}><path stroke="gray" d="M3 0h19M3 1h1m18 0h1M3 2h1m18 0h2M3 3h1m18 0h1m1 0h1M3 4h1m18 0h1m2 0h1M3 5h1m18 0h1m3 0h1M3 6h1m18 0h1M3 7h1M3 8h1M3 9h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1" /><path stroke="#000" d="M22 0h1m0 1h1m0 1h1m0 1h1m0 1h1m0 1h1m-5 1h6m-1 1h1m-1 1h1M13 9h4m11 0h1m-17 1h2m2 0h2m10 0h1m-17 1h2m2 0h2m10 0h1m-13 1h2m10 0h1m-14 1h2m11 0h1m-15 1h2m12 0h1m-15 1h2m12 0h1m-1 1h1m-15 1h2m12 0h1m-15 1h2m12 0h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1M3 31h26" /><path stroke="#fff" d="M4 1h18M4 2h18M4 3h18M4 4h18m1 0h1M4 5h18m1 0h2M4 6h18M4 7h23M4 8h23M4 9h9m4 0h10M4 10h8m2 0h2m2 0h9M4 11h8m2 0h2m2 0h9M4 12h12m2 0h9M4 13h11m2 0h10M4 14h10m2 0h11M4 15h10m2 0h11M4 16h23M4 17h10m2 0h11M4 18h10m2 0h11M4 19h23M4 20h23M4 21h23M4 22h23M4 23h23M4 24h23M4 25h23M4 26h23M4 27h23M4 28h23M4 29h23" /><path stroke="silver" d="M23 3h1m0 1h1m0 1h1m1 2h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1M4 30h24" /></svg>;
const Mso5enu108_16x16_4 = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" shapeRendering="crispEdges" viewBox="0 -0.5 16 16" {...props}><path stroke="gray" d="M2 0h9M2 1h1m8 0h1M2 2h1m8 0h1M2 3h1M2 4h1M2 5h1M2 6h1M2 7h1M2 8h1M2 9h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1" /><path stroke="#000" d="M11 0h2m-1 1h2m0 1h1m-4 1h4m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1M2 15h13" /><path stroke="#fff" d="M3 1h8M3 2h8m1 0h2M3 3h8M3 4h10M3 5h10M3 6h10M3 7h10M3 8h10M3 9h10M3 10h10M3 11h10M3 12h10M3 13h10" /><path stroke="silver" d="M13 4h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1M3 14h11" /></svg>;

export const mso5enu108Data = {
  '32x32_4': Mso5enu108_32x32_4,
  '16x16_4': Mso5enu108_16x16_4
};

export interface Mso5enu108Props extends SVGProps<SVGSVGElement> {
  /**
   * Icon variant to use.
   **/
  variant?: '32x32_4' | '16x16_4';
}

const Mso5enu108Component = ({
  variant = '32x32_4',
  ...rest
}: Mso5enu108Props) => {
  const Svg = mso5enu108Data[variant];

  return <Svg {...rest} />;
};

export const Mso5enu108 = React.memo(Mso5enu108Component);
Mso5enu108.displayName = 'Mso5enu108';
