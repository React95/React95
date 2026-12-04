import React from 'react';
import type { SVGProps } from "react";

const Msdxm209_32x32_4 = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" shapeRendering="crispEdges" viewBox="0 -0.5 32 32" {...props}><path stroke="#fff" d="M0 0h21M0 1h1M0 2h1M0 3h1M0 4h1M0 5h1M0 6h1M0 7h1m9 0h21M0 8h1m9 0h1M0 9h1m9 0h1M0 10h1m9 0h1M0 11h1m9 0h1M0 12h1m9 0h1M0 13h1m9 0h1M0 14h1m3 0h21M0 15h1m3 0h1m-5 1h1m3 0h1m-5 1h1m3 0h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1" /><path stroke="gray" d="M21 0h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m9 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-7 1h1m5 0h1m-7 1h1m5 0h1m-7 1h1m5 0h1M1 17h3m21 0h1m5 0h1m-7 1h1m5 0h1m-7 1h1m5 0h1m-7 1h1m5 0h1m-7 1h1m5 0h1m-7 1h1m5 0h1m-7 1h1m5 0h1m-7 1h7m-7 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1M5 31h21" /><path stroke="navy" d="M1 1h20M1 2h20M11 8h20M11 9h20M5 15h20M5 16h20" /><path stroke="silver" d="M1 3h20M1 4h1m18 0h1M1 5h1m18 0h1M1 6h1m18 0h1M1 7h1M1 8h1M1 9h1m-1 1h1m9 0h20M1 11h1m9 0h1m18 0h1M1 12h1m9 0h1m18 0h1M1 13h1m9 0h1m18 0h1M1 14h3m26 0h1M1 15h1m1 0h1m26 0h1M1 16h3m26 0h1M5 17h20m5 0h1M5 18h1m18 0h1m5 0h1M5 19h1m18 0h1m5 0h1M5 20h1m18 0h1m5 0h1M5 21h1m18 0h1m1 0h5M5 22h1m18 0h1m1 0h5M5 23h1m18 0h1m1 0h5M5 24h1m18 0h1M5 25h1m18 0h1M5 26h1m18 0h1M5 27h1m18 0h1M5 28h20M5 29h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h8M5 30h20" /><path stroke="#000" d="M2 4h18M2 5h18M2 6h18M2 7h8M2 8h8M2 9h8m-8 1h8m-8 1h8m2 0h18M2 12h8m2 0h18M2 13h8m2 0h18m-4 1h4m-4 1h4m-4 1h4m-4 1h4M6 18h18m2 0h4M6 19h18m2 0h4M6 20h18m2 0h4M6 21h18M6 22h18M6 23h18M6 24h18M6 25h18M6 26h18M6 27h18m-12 2h1m1 0h1m1 0h1" /><path stroke="#00f" d="M2 15h1m3 14h1m1 0h1m1 0h1" /></svg>;

export const msdxm209Data = {
  '32x32_4': Msdxm209_32x32_4
};

export interface Msdxm209Props extends SVGProps<SVGSVGElement> {
  /**
   * Icon variant to use.
   **/
  variant?: '32x32_4';
}

const Msdxm209Component = ({
  variant = '32x32_4',
  ...rest
}: Msdxm209Props) => {
  const Svg = msdxm209Data[variant];

  return <Svg {...rest} />;
};

export const Msdxm209 = React.memo(Msdxm209Component);
Msdxm209.displayName = 'Msdxm209';
