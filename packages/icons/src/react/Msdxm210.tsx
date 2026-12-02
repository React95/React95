import React from 'react';
import type { SVGProps } from "react";

const Msdxm210_32x32_4 = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" shapeRendering="crispEdges" viewBox="0 -0.5 32 32" {...props}><path stroke="#fff" d="M5 7h21M5 8h1M5 9h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1" /><path stroke="gray" d="M26 7h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1M6 24h21" /><path stroke="navy" d="M6 8h20M6 9h20" /><path stroke="silver" d="M6 10h20M6 11h1m18 0h1M6 12h1m18 0h1M6 13h1m18 0h1M6 14h1m18 0h1M6 15h1m18 0h1M6 16h1m18 0h1M6 17h1m18 0h1M6 18h1m18 0h1M6 19h1m18 0h1M6 20h1m18 0h1M6 21h20M6 22h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h8M6 23h20" /><path stroke="#000" d="M7 11h18M7 12h18M7 13h18M7 14h18M7 15h18M7 16h18M7 17h18M7 18h18M7 19h18M7 20h18m-12 2h1m1 0h1m1 0h1" /><path stroke="#00f" d="M7 22h1m1 0h1m1 0h1" /></svg>;

export const msdxm210Data = {
  '32x32_4': Msdxm210_32x32_4
};

export interface Msdxm210Props extends SVGProps<SVGSVGElement> {
  /**
   * Icon variant to use.
   **/
  variant?: '32x32_4';
}

const Msdxm210Component = ({
  variant = '32x32_4',
  ...rest
}: Msdxm210Props) => {
  const Svg = msdxm210Data[variant];

  return <Svg {...rest} />;
};

export const Msdxm210 = React.memo(Msdxm210Component);
Msdxm210.displayName = 'Msdxm210';
