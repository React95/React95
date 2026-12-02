import React from 'react';
import type { SVGProps } from "react";

const Msdxm5219_16x16_4 = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" shapeRendering="crispEdges" viewBox="0 -0.5 16 16" {...props}><path stroke="#fff" d="M6 2h1M5 3h2M4 4h1m1 0h1M2 5h2m2 0h1M2 6h1m3 0h1M2 7h1m3 0h1M2 8h1m3 0h1m3 0h1m3 0h1M2 9h2m2 0h1m4 0h1m1 0h1M4 10h1m1 0h1m5 0h1m-8 1h2m4 0h1m1 0h1m-8 1h1m3 0h1m3 0h1" /></svg>;

export const msdxm5219Data = {
  '16x16_4': Msdxm5219_16x16_4
};

export interface Msdxm5219Props extends SVGProps<SVGSVGElement> {
  /**
   * Icon variant to use.
   **/
  variant?: '16x16_4';
}

const Msdxm5219Component = ({
  variant = '16x16_4',
  ...rest
}: Msdxm5219Props) => {
  const Svg = msdxm5219Data[variant];

  return <Svg {...rest} />;
};

export const Msdxm5219 = React.memo(Msdxm5219Component);
Msdxm5219.displayName = 'Msdxm5219';
