import React from 'react';
import type { SVGProps } from "react";

const Joy108_16x16_4 = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" shapeRendering="crispEdges" viewBox="0 -0.5 16 16" {...props}><path stroke="#ff0" d="M9 6h4M7 7h8M7 8h3m2 0h3M6 9h4m2 0h4M6 10h4m2 0h4M6 11h4m2 0h4M6 12h10m-9 1h3m2 0h3m-8 1h8m-6 1h4" /><path stroke="#000" d="M10 8h2m-2 1h2m-2 1h2m-2 1h2m-2 2h2" /></svg>;
const Joy108_32x32_4 = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" shapeRendering="crispEdges" viewBox="0 -0.5 32 32" {...props}><path stroke="#ff0" d="M18 10h7m-9 1h11m-12 1h13m-14 1h15m-16 1h17m-18 1h8m2 0h9m-19 1h7m4 0h8m-20 1h8m4 0h9m-21 1h8m4 0h9m-21 1h8m4 0h9m-21 1h8m4 0h9m-21 1h9m2 0h10m-21 1h9m2 0h10m-21 1h21m-21 1h9m2 0h10m-20 1h7m4 0h8m-19 1h8m2 0h9m-18 1h17m-16 1h15m-14 1h13m-12 1h11m-9 1h7" /><path stroke="gray" d="M30 12h1" /><path stroke="#000" d="M20 15h2m-3 1h4m-4 1h4m-4 1h4m-4 1h4m-4 1h4m-3 1h2m-2 1h2m-2 2h2m-3 1h4m-3 1h2" /></svg>;

export const joy108Data = {
  '16x16_4': Joy108_16x16_4,
  '32x32_4': Joy108_32x32_4
};

export interface Joy108Props extends SVGProps<SVGSVGElement> {
  /**
   * Icon variant to use.
   **/
  variant?: '16x16_4' | '32x32_4';
}

const Joy108Component = ({
  variant = '16x16_4',
  ...rest
}: Joy108Props) => {
  const Svg = joy108Data[variant];

  return <Svg {...rest} />;
};

export const Joy108 = React.memo(Joy108Component);
Joy108.displayName = 'Joy108';
