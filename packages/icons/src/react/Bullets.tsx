import React from 'react';
import type { SVGProps } from "react";

const Bullets_16x16_4 = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" shapeRendering="crispEdges" viewBox="0 -0.5 16 16" {...props}><path stroke="navy" d="M1 1h3M1 2h3M1 3h3M1 6h3M1 7h3M1 8h3m-3 3h3m-3 1h3m-3 1h3" /><path stroke="#000" d="M6 2h8M6 7h8m-8 5h8" /></svg>;
const Bullets_24x24_4 = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" shapeRendering="crispEdges" viewBox="0 -0.5 24 24" {...props}><path stroke="navy" d="M2 4h4M2 5h4M2 6h4M2 7h4m-4 3h4m-4 1h4m-4 1h4m-4 1h4m-4 3h4m-4 1h4m-4 1h4m-4 1h4" /><path stroke="#000" d="M8 6h13M8 12h13M8 18h13" /></svg>;

export const bulletsData = {
  '16x16_4': Bullets_16x16_4,
  '24x24_4': Bullets_24x24_4
};

export interface BulletsProps extends SVGProps<SVGSVGElement> {
  /**
   * Icon variant to use.
   **/
  variant?: '16x16_4' | '24x24_4';
}

const BulletsComponent = ({
  variant = '16x16_4',
  ...rest
}: BulletsProps) => {
  const Svg = bulletsData[variant];

  return <Svg {...rest} />;
};

export const Bullets = React.memo(BulletsComponent);
Bullets.displayName = 'Bullets';
