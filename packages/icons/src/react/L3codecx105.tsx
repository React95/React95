import React from 'react';
import type { SVGProps } from "react";

const L3codecx105_32x32_4 = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" shapeRendering="crispEdges" viewBox="0 -0.5 32 32" {...props}><path stroke="green" d="M0 0h8m1 0h6m1 0h3m1 0h3m1 0h3m1 0h4M0 1h8m1 0h6m1 0h3m1 0h3m1 0h3m1 0h4M0 2h8m1 0h6m1 0h3m1 0h3m1 0h3m1 0h4M0 3h8m1 0h6m1 0h3m1 0h3m1 0h3m1 0h4M0 4h8m1 0h6M0 5h8m1 0h6m1 0h3m1 0h3m1 0h3m1 0h4M0 6h8m1 0h6m1 0h3m1 0h3m1 0h3m1 0h4M0 7h8m1 0h6m1 0h3m1 0h3m1 0h3m1 0h4M0 9h8m1 0h6m1 0h3m1 0h3m1 0h3m1 0h4M0 10h8m1 0h6m1 0h3m1 0h3m1 0h3m1 0h4M0 11h8m1 0h6m1 0h3m1 0h3m1 0h3m1 0h4M0 12h8m1 0h6M0 13h8m1 0h6m1 0h3m1 0h3m1 0h3m1 0h4M0 14h8m1 0h6m1 0h3m1 0h3m1 0h3m1 0h4M0 15h8m1 0h6m1 0h3m1 0h3m1 0h3m1 0h4M0 17h32M0 18h32M0 19h9m2 0h2m2 0h3m5 0h9M0 20h9m2 0h2m2 0h2m6 0h9M0 21h9m2 0h2m2 0h2m3 0h2m1 0h9M0 22h9m2 0h2m2 0h2m2 0h13M0 23h9m2 0h2m2 0h2m5 0h10M0 24h9m2 0h2m2 0h4m5 0h8M0 25h9m2 0h2m2 0h7m2 0h8M0 26h9m2 0h2m2 0h2m2 0h2m3 0h8M0 27h9m2 0h2m2 0h2m7 0h8M0 28h9m2 0h2m2 0h2m6 0h9M0 29h32M0 30h32M0 31h32" /><path stroke="#fff" d="M8 0h1m6 0h1m3 0h1m3 0h1m3 0h1M8 1h1m6 0h1m3 0h1m3 0h1m3 0h1M8 2h1m6 0h1m3 0h1m3 0h1m3 0h1M8 3h1m6 0h1m3 0h1m3 0h1m3 0h1M8 4h1m6 0h17M8 5h1m6 0h1m3 0h1m3 0h1m3 0h1M8 6h1m6 0h1m3 0h1m3 0h1m3 0h1M8 7h1m6 0h1m3 0h1m3 0h1m3 0h1M0 8h32M8 9h1m6 0h1m3 0h1m3 0h1m3 0h1M8 10h1m6 0h1m3 0h1m3 0h1m3 0h1M8 11h1m6 0h1m3 0h1m3 0h1m3 0h1M8 12h1m6 0h17M8 13h1m6 0h1m3 0h1m3 0h1m3 0h1M8 14h1m6 0h1m3 0h1m3 0h1m3 0h1M8 15h1m6 0h1m3 0h1m3 0h1m3 0h1M0 16h32M9 19h2m2 0h2m4 0h3M9 20h2m2 0h2m3 0h5M9 21h2m2 0h2m2 0h2M9 22h2m2 0h2m2 0h2M9 23h2m2 0h2m3 0h2M9 24h2m2 0h2m6 0h2M9 25h2m2 0h2m7 0h2M9 26h2m2 0h2m7 0h2M9 27h2m2 0h2m2 0h6M9 28h2m2 0h2m3 0h4" /><path stroke="silver" d="M18 19h1m3 0h1m-6 1h1m1 1h1m0 2h2m-3 1h2m-4 2h1m3 0h1m1 1h1m-7 1h1m4 0h1" /><path stroke="gray" d="M22 21h1m-6 2h1m5 1h1m-6 2h1" /></svg>;

export const l3codecx105Data = {
  '32x32_4': L3codecx105_32x32_4
};

export interface L3codecx105Props extends SVGProps<SVGSVGElement> {
  /**
   * Icon variant to use.
   **/
  variant?: '32x32_4';
}

const L3codecx105Component = ({
  variant = '32x32_4',
  ...rest
}: L3codecx105Props) => {
  const Svg = l3codecx105Data[variant];

  return <Svg {...rest} />;
};

export const L3codecx105 = React.memo(L3codecx105Component);
L3codecx105.displayName = 'L3codecx105';
