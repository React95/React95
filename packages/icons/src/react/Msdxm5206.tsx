import React from 'react';
import type { SVGProps } from "react";

const Msdxm5206_16x16_4 = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" shapeRendering="crispEdges" viewBox="0 -0.5 16 16" {...props}><path stroke="#0ff" d="M4 6h7M5 7h5M6 8h3M7 9h1" /></svg>;

export const msdxm5206Data = {
  '16x16_4': Msdxm5206_16x16_4
};

export interface Msdxm5206Props extends SVGProps<SVGSVGElement> {
  /**
   * Icon variant to use.
   **/
  variant?: '16x16_4';
}

const Msdxm5206Component = ({
  variant = '16x16_4',
  ...rest
}: Msdxm5206Props) => {
  const Svg = msdxm5206Data[variant];

  return <Svg {...rest} />;
};

export const Msdxm5206 = React.memo(Msdxm5206Component);
Msdxm5206.displayName = 'Msdxm5206';
