import React from 'react';
import type { SVGProps } from "react";

const Msdxm5294_16x16_4 = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" shapeRendering="crispEdges" viewBox="0 -0.5 16 16" {...props}><path stroke="#0f0" d="M10 7h1m-1 1h2m-2 1h3m-7 1h1m1 0h1m1 0h4m-9 1h1m1 0h1m1 0h6m-9 1h1m1 0h1m1 0h4m-4 1h3m-3 1h2m-2 1h1" /><path stroke="green" d="M2 10h4m1 0h1m1 0h1m-8 1h3m1 0h1m1 0h1m-7 1h4m1 0h1m1 0h1" /></svg>;

export const msdxm5294Data = {
  '16x16_4': Msdxm5294_16x16_4
};

export interface Msdxm5294Props extends SVGProps<SVGSVGElement> {
  /**
   * Icon variant to use.
   **/
  variant?: '16x16_4';
}

const Msdxm5294Component = ({
  variant = '16x16_4',
  ...rest
}: Msdxm5294Props) => {
  const Svg = msdxm5294Data[variant];

  return <Svg {...rest} />;
};

export const Msdxm5294 = React.memo(Msdxm5294Component);
Msdxm5294.displayName = 'Msdxm5294';
