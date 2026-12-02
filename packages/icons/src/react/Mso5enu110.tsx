import React from 'react';
import type { SVGProps } from "react";

const Mso5enu110_32x32_4 = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" shapeRendering="crispEdges" viewBox="0 -0.5 32 32" {...props}><path stroke="gray" d="M4 8h26M3 9h1m25 0h1M2 10h1m25 0h2M1 11h1m25 0h3M1 12h1m25 0h3M1 13h1m25 0h3M1 14h1m25 0h3M1 15h1m2 0h21m2 0h3M1 16h1m25 0h3M1 17h1m2 0h21m2 0h3M1 18h1m25 0h3M1 19h1m25 0h2M1 20h27" /><path stroke="silver" d="M4 9h25M3 10h25M3 12h19m3 0h2M3 13h19m3 0h2M3 14h24M3 15h1m21 0h2M3 16h1m21 0h2M3 17h1m21 0h2M3 18h1m21 0h2M3 19h24" /><path stroke="#000" d="M30 9h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-2 1h1m-2 1h1M2 21h26" /><path stroke="#fff" d="M2 11h25M2 12h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m1 0h21M2 17h1m-1 1h1m1 0h21M2 19h1" /><path stroke="#0f0" d="M22 12h3" /><path stroke="green" d="M22 13h3" /></svg>;
const Mso5enu110_16x16_4 = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" shapeRendering="crispEdges" viewBox="0 -0.5 16 16" {...props}><path stroke="gray" d="M2 4h13M1 5h1m12 0h1M0 6h1m12 0h2M0 7h1m12 0h2M0 8h1m12 0h2M0 9h1m1 0h10m1 0h2M0 10h1m12 0h1" /><path stroke="silver" d="M2 5h12M1 7h10M1 8h12M1 9h1m10 0h1M1 10h1m10 0h1" /><path stroke="#000" d="M15 5h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-2 1h1M1 11h13" /><path stroke="#fff" d="M1 6h12M2 10h10" /><path stroke="green" d="M11 7h1" /><path stroke="#0f0" d="M12 7h1" /></svg>;

export const mso5enu110Data = {
  '32x32_4': Mso5enu110_32x32_4,
  '16x16_4': Mso5enu110_16x16_4
};

export interface Mso5enu110Props extends SVGProps<SVGSVGElement> {
  /**
   * Icon variant to use.
   **/
  variant?: '32x32_4' | '16x16_4';
}

const Mso5enu110Component = ({
  variant = '32x32_4',
  ...rest
}: Mso5enu110Props) => {
  const Svg = mso5enu110Data[variant];

  return <Svg {...rest} />;
};

export const Mso5enu110 = React.memo(Mso5enu110Component);
Mso5enu110.displayName = 'Mso5enu110';
