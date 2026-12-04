import React from 'react';
import type { SVGProps } from "react";

const Msdxm5214_16x16_4 = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" shapeRendering="crispEdges" viewBox="0 -0.5 16 16" {...props}><path stroke="maroon" d="M7 2h4M5 3h2m4 0h2M4 4h1m8 0h1M4 5h1m8 0h1M3 6h1m10 0h1M3 7h1m10 0h1M3 8h1m10 0h1M3 9h1m10 0h1M4 10h1m8 0h1M4 11h1m8 0h1m-9 1h2m4 0h2m-6 1h4" /><path stroke="red" d="M7 3h4M5 4h1m1 0h4m1 0h1M8 5h2M4 6h2m6 0h2M4 7h3m4 0h3M4 8h3m4 0h3M4 9h2m6 0h2m-6 1h2m-5 1h1m1 0h4m1 0h1m-6 1h4" /><path stroke="#fff" d="M6 4h1m4 0h1M5 5h3m2 0h3M6 6h6M7 7h4M7 8h4M6 9h6m-7 1h3m2 0h3m-7 1h1m4 0h1" /></svg>;

export const msdxm5214Data = {
  '16x16_4': Msdxm5214_16x16_4
};

export interface Msdxm5214Props extends SVGProps<SVGSVGElement> {
  /**
   * Icon variant to use.
   **/
  variant?: '16x16_4';
}

const Msdxm5214Component = ({
  variant = '16x16_4',
  ...rest
}: Msdxm5214Props) => {
  const Svg = msdxm5214Data[variant];

  return <Svg {...rest} />;
};

export const Msdxm5214 = React.memo(Msdxm5214Component);
Msdxm5214.displayName = 'Msdxm5214';
