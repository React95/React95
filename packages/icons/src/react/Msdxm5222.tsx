import React from 'react';
import type { SVGProps } from "react";

const Msdxm5222_16x16_4 = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" shapeRendering="crispEdges" viewBox="0 -0.5 16 16" {...props}><path stroke="#000" d="M0 0h16M0 1h16M0 2h16M0 3h16M0 4h1m5 0h4m5 0h1M7 5h2M3 6h1m3 0h2m3 0h1M3 7h6m3 0h4M3 8h6m3 0h4M3 9h1m3 0h2m3 0h1m-6 1h2m-9 1h1m5 0h4m5 0h1M0 12h16M0 13h16M0 14h16M0 15h16" /><path stroke="#fff" d="M1 4h5m4 0h5M0 5h7m2 0h7M0 6h3m1 0h3m2 0h3m1 0h3M0 7h3m6 0h3M0 8h3m6 0h3M0 9h3m1 0h3m2 0h3m1 0h3M0 10h7m2 0h7M1 11h5m4 0h5" /></svg>;

export const msdxm5222Data = {
  '16x16_4': Msdxm5222_16x16_4
};

export interface Msdxm5222Props extends SVGProps<SVGSVGElement> {
  /**
   * Icon variant to use.
   **/
  variant?: '16x16_4';
}

const Msdxm5222Component = ({
  variant = '16x16_4',
  ...rest
}: Msdxm5222Props) => {
  const Svg = msdxm5222Data[variant];

  return <Svg {...rest} />;
};

export const Msdxm5222 = React.memo(Msdxm5222Component);
Msdxm5222.displayName = 'Msdxm5222';
