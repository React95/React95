import React from 'react';
import type { SVGProps } from "react";

const Msdxm4056_32x32_4 = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" shapeRendering="crispEdges" viewBox="0 -0.5 32 32" {...props}><path stroke="#000" d="M11 1h1m-1 2h1M8 4h1m5 0h1M3 5h4m2 0h1m1 0h1m1 0h1M2 6h1m4 0h1m2 0h1m1 0h1M1 7h10m2 0h1m1 0h1M1 8h1m9 0h2M1 9h1m9 0h1m1 0h1M1 10h1m9 0h1m2 0h1M1 11h1m9 0h1M1 12h1m9 0h1M1 13h1m9 0h1M1 14h11" /><path stroke="#ff0" d="M3 6h4M2 8h9M2 9h9m-9 1h9m-9 1h9m-9 1h9m-9 1h9" /></svg>;
const Msdxm4056_16x16_4 = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" shapeRendering="crispEdges" viewBox="0 -0.5 16 16" {...props}><path stroke="#000" d="M11 1h1m-1 2h1M8 4h1m5 0h1M3 5h4m2 0h1m1 0h1m1 0h1M2 6h1m4 0h1m2 0h1m1 0h1M1 7h10m2 0h1m1 0h1M1 8h1m9 0h2M1 9h1m9 0h1m1 0h1M1 10h1m9 0h1m2 0h1M1 11h1m9 0h1M1 12h1m9 0h1M1 13h1m9 0h1M1 14h11" /><path stroke="#ff0" d="M3 6h4M2 8h9M2 9h9m-9 1h9m-9 1h9m-9 1h9m-9 1h9" /></svg>;

export const msdxm4056Data = {
  '32x32_4': Msdxm4056_32x32_4,
  '16x16_4': Msdxm4056_16x16_4
};

export interface Msdxm4056Props extends SVGProps<SVGSVGElement> {
  /**
   * Icon variant to use.
   **/
  variant?: '32x32_4' | '16x16_4';
}

const Msdxm4056Component = ({
  variant = '32x32_4',
  ...rest
}: Msdxm4056Props) => {
  const Svg = msdxm4056Data[variant];

  return <Svg {...rest} />;
};

export const Msdxm4056 = React.memo(Msdxm4056Component);
Msdxm4056.displayName = 'Msdxm4056';
