import React from 'react';
import type { SVGProps } from "react";

const Openenu181_32x32_4 = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" shapeRendering="crispEdges" viewBox="0 -0.5 32 32" {...props}><path stroke="#000" d="M2 1h2M1 2h10M1 3h21M1 4h22M3 5h20M9 6h15M11 7h6m2 0h5M10 8h6m4 0h4M9 9h6m5 0h4M8 10h6m6 0h4M8 11h5m6 0h5M7 12h5m7 0h5M7 13h5m7 0h4M7 14h4m9 0h2M7 15h4m-5 1h5m-5 1h5m-5 1h4m-4 1h4m-5 1h5m-5 1h5m-5 1h4m16 0h2M5 23h4m14 0h5M5 24h23M5 25h22M5 26h22M7 27h18" /></svg>;
const Openenu181_16x16_4 = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" shapeRendering="crispEdges" viewBox="0 -0.5 16 16" {...props}><path stroke="#000" d="M2 0h11M1 1h13M1 2h13M2 3h11M5 4h4M2 5h10M1 6h12M1 7h12M2 8h10M3 9h8m-6 1h4m-4 1h5m-5 1h5m-4 1h3" /></svg>;
const Openenu181_32x32_1 = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" shapeRendering="crispEdges" viewBox="0 -0.5 32 32" {...props}><path stroke="#000" d="M3 1h3m14 0h7M2 2h5m10 0h11M2 3h26M3 4h24M4 5h17M6 6h13m-8 1h4m-5 1h5m-5 1h5m-5 1h4m-8 1h2m2 0h4m2 0h5M5 12h17M5 13h17M5 14h16M6 15h11M7 16h7m-6 1h4m11 0h2M7 18h5m10 0h4M7 19h5m9 0h5M7 20h4m10 0h5M7 21h4m9 0h5M7 22h4m9 0h5M7 23h4m8 0h5M7 24h4m7 0h6M7 25h5m5 0h6M7 26h6m3 0h6M8 27h13M8 28h12m-10 1h9m-8 1h6" /></svg>;

export const openenu181Data = {
  '32x32_4': Openenu181_32x32_4,
  '16x16_4': Openenu181_16x16_4,
  '32x32_1': Openenu181_32x32_1
};

export interface Openenu181Props extends SVGProps<SVGSVGElement> {
  /**
   * Icon variant to use.
   **/
  variant?: '32x32_4' | '16x16_4' | '32x32_1';
}

const Openenu181Component = ({
  variant = '32x32_4',
  ...rest
}: Openenu181Props) => {
  const Svg = openenu181Data[variant];

  return <Svg {...rest} />;
};

export const Openenu181 = React.memo(Openenu181Component);
Openenu181.displayName = 'Openenu181';
