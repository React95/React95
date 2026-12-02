import React from 'react';
import type { SVGProps } from "react";

const Msdxm5293_16x16_4 = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" shapeRendering="crispEdges" viewBox="0 -0.5 16 16" {...props}><path stroke="#0f0" d="M5 0h1M4 1h2M3 2h3M2 3h4m1 0h1m1 0h1M1 4h6m1 0h1m1 0h1M2 5h4m1 0h1m1 0h1M3 6h3M4 7h2m4 0h1M5 8h1m4 0h2m-2 1h3m-7 1h1m1 0h1m1 0h4m-9 1h1m1 0h1m1 0h6m-9 1h1m1 0h1m1 0h4m-4 1h3m-3 1h2m-2 1h1" /><path stroke="green" d="M6 3h1m1 0h1m1 0h4M7 4h1m1 0h1m1 0h3M6 5h1m1 0h1m1 0h4M2 10h4m1 0h1m1 0h1m-8 1h3m1 0h1m1 0h1m-7 1h4m1 0h1m1 0h1" /></svg>;

export const msdxm5293Data = {
  '16x16_4': Msdxm5293_16x16_4
};

export interface Msdxm5293Props extends SVGProps<SVGSVGElement> {
  /**
   * Icon variant to use.
   **/
  variant?: '16x16_4';
}

const Msdxm5293Component = ({
  variant = '16x16_4',
  ...rest
}: Msdxm5293Props) => {
  const Svg = msdxm5293Data[variant];

  return <Svg {...rest} />;
};

export const Msdxm5293 = React.memo(Msdxm5293Component);
Msdxm5293.displayName = 'Msdxm5293';
