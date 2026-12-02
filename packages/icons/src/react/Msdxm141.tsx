import React from 'react';
import type { SVGProps } from "react";

const Msdxm141_32x32_4 = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" shapeRendering="crispEdges" viewBox="0 -0.5 32 32" {...props}><path stroke="#ff0" d="M12 6h7m-9 1h2m5 0h5M9 8h2m5 0h1m1 0h5M9 9h1m7 0h1m1 0h4M8 10h2m8 0h6M8 11h2m9 0h5M8 12h2m8 0h6M8 13h2m7 0h1m1 0h5M8 14h3m7 0h6M9 15h5m1 0h1m1 0h1m1 0h4M9 16h6m1 0h6m-12 1h11m-10 1h9m-8 1h6m-5 1h5" /><path stroke="#fff" d="M12 7h5m-6 1h5m1 0h1m-8 1h7m1 0h1m-9 1h8m-8 1h9m-9 1h8m-8 1h7m1 0h1m-8 1h7m-4 1h1m1 0h1m1 0h1m-4 1h1m-2 7h1m-1 3h1" /><path stroke="olive" d="M20 18h1m-3 1h1m-7 1h1m5 0h1m-7 1h7m-1 1h1m-1 1h1m-1 3h1" /><path stroke="gray" d="M12 22h6m-2 1h2m-6 1h2m1 0h4m-7 1h2m1 0h4m-3 1h2m-5 1h5m-3 1h3" /><path stroke="silver" d="M12 23h2m1 0h1m-2 1h1m-1 1h1m-3 1h2m1 0h1" /></svg>;

export const msdxm141Data = {
  '32x32_4': Msdxm141_32x32_4
};

export interface Msdxm141Props extends SVGProps<SVGSVGElement> {
  /**
   * Icon variant to use.
   **/
  variant?: '32x32_4';
}

const Msdxm141Component = ({
  variant = '32x32_4',
  ...rest
}: Msdxm141Props) => {
  const Svg = msdxm141Data[variant];

  return <Svg {...rest} />;
};

export const Msdxm141 = React.memo(Msdxm141Component);
Msdxm141.displayName = 'Msdxm141';
