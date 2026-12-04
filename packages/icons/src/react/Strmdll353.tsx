import React from 'react';
import type { SVGProps } from "react";

const Strmdll353_32x32_4 = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" shapeRendering="crispEdges" viewBox="0 -0.5 32 32" {...props}><path stroke="gray" d="M21 0h2m-4 1h2m-4 1h2m-4 1h2m-4 1h2m-4 1h2M9 6h2M7 7h2M5 8h2M3 9h2m-4 1h2m-3 1h1m-1 1h1m-1 1h1m6 0h2m3 0h2m3 0h2M1 14h1m-1 1h1m-1 1h1m23 0h1M1 17h1m23 0h1M1 18h1m24 0h2M1 19h1m-1 1h1m-1 1h1m27 0h1M1 22h1m25 0h1M1 23h1m-1 1h1m21 0h1M1 25h1m21 0h1M1 26h1m21 0h1M1 27h1m21 0h1M1 28h13m5 0h5" /><path stroke="#000" d="M21 1h3m-5 1h1m3 0h2m-8 1h8M15 4h1m4 0h3M13 5h8M11 6h1m4 0h3M9 7h8M7 8h1m4 0h3M5 9h8M3 10h1m4 0h3m-8 1h6m-6 1h3m-3 1h4m2 0h3m2 0h3m2 0h3M2 14h3m2 0h3m2 0h3m2 0h3M2 15h2m1 0h3m2 0h3m2 0h3m2 0h1m5 0h2M3 16h3m2 0h3m2 0h3m2 0h2m8 0h1m2 0h1M2 17h2m2 0h3m2 0h3m2 0h3m9 0h1m2 0h1m-1 1h1m-1 1h1m-12 1h1m9 0h1m-1 1h1m-3 1h2m-7 1h5m-6 1h1m1 0h1m-4 1h1m2 0h1m-5 1h1m3 0h1m-6 1h1m4 0h1m-7 1h1m5 0h1M2 29h12m3 0h8m-11 1h3" /><path stroke="#fff" d="M20 2h3m-7 2h4m-8 2h4M8 8h4m-8 2h4m-6 1h1m-2 1h1m0 1h1m24 0h1M5 14h2m3 0h2m3 0h2m3 0h1m8 0h1M4 15h1m3 0h2m3 0h2m3 0h2M2 16h1m3 0h2m3 0h2m3 0h2m12 0h1M4 17h2m3 0h2m3 0h2m3 0h1M2 18h18m10 0h1M2 19h18M2 20h4m2 0h4m2 0h4m1 0h1m9 0h1M2 21h3m1 0h2m1 0h2m1 0h2m1 0h2m11 0h1M2 22h5m1 0h5m1 0h4m7 0h2M2 23h6m1 0h3m1 0h5M2 24h3m1 0h2m1 0h2m1 0h4M2 25h4m2 0h3m11 0h1M2 26h12m7 0h2M2 27h12m6 0h3" /><path stroke="#ff0" d="M1 11h1m0 1h1m-2 1h1m23 0h2m-4 1h6m-7 1h4m2 0h2m-8 1h3m4 0h1m-9 1h4m4 0h2m-10 1h2m1 0h2m2 0h2m-9 1h3m1 0h5m-8 1h3m1 0h3m-8 1h7m-8 1h2m2 0h1m-6 1h2m1 0h1m-5 1h2m1 0h1m-5 1h2m1 0h1m-5 1h2m1 0h1m-5 1h2m1 0h1m-4 1h1m1 0h1m-2 1h1" /><path stroke="olive" d="M24 12h4m-6 1h2m4 0h2m-9 1h1m8 0h1m-10 1h1m8 0h1m-11 1h1m-1 1h1m-1 1h1m2 0h1m-4 1h1m3 0h1m-4 1h1m3 0h1m-7 1h2m-3 1h1m3 0h2m-6 1h1m2 0h1m-6 1h2m2 0h1m-6 1h1m3 0h1m-6 1h1m3 0h1m-5 1h1m2 0h1m-4 1h1m1 0h1m-3 1h2" /><path stroke="silver" d="M24 13h1m-3 1h1m-2 2h1m8 3h1m-12 3h1m-4 3h1m-2 1h1" /><path stroke="red" d="M6 20h2m-3 1h1m2 0h1m-2 1h1m0 1h1m-4 1h1m2 0h1m-3 1h2" /><path stroke="#00f" d="M12 20h2m-3 1h1m2 0h1m-2 1h1m-2 1h1m-2 1h1m-1 1h4" /><path stroke="green" d="M18 20h1m-2 1h2" /></svg>;

export const strmdll353Data = {
  '32x32_4': Strmdll353_32x32_4
};

export interface Strmdll353Props extends SVGProps<SVGSVGElement> {
  /**
   * Icon variant to use.
   **/
  variant?: '32x32_4';
}

const Strmdll353Component = ({
  variant = '32x32_4',
  ...rest
}: Strmdll353Props) => {
  const Svg = strmdll353Data[variant];

  return <Svg {...rest} />;
};

export const Strmdll353 = React.memo(Strmdll353Component);
Strmdll353.displayName = 'Strmdll353';
