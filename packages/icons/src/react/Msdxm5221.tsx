import React from 'react';
import type { SVGProps } from "react";

const Msdxm5221_24x16_4 = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="16" shapeRendering="crispEdges" viewBox="0 -0.5 24 16" {...props}><path stroke="#ff0" d="M2 2h1m17 0h1M3 3h1m15 0h1M2 7h2m15 0h2M3 11h1m15 0h1M2 12h1m17 0h1" /><path stroke="silver" d="M6 2h1m9 0h1M6 3h2m7 0h2M6 4h1m1 0h1m5 0h1m1 0h1M6 5h1m2 0h2m1 0h2m2 0h1M6 6h1m2 0h2m1 0h2m2 0h1M6 7h1m2 0h2m1 0h2m2 0h1M6 8h1m2 0h2m1 0h2m2 0h1M6 9h1m2 0h2m1 0h2m2 0h1M6 10h1m1 0h1m5 0h1m1 0h1M6 11h2m7 0h2M6 12h1m9 0h1" /><path stroke="#fff" d="M7 4h1m7 0h1M7 5h2m5 0h2M8 6h1m5 0h1" /><path stroke="gray" d="M7 6h1m7 0h1M7 7h2m5 0h2M7 8h2m5 0h2M7 9h2m5 0h2m-9 1h1m7 0h1" /></svg>;

export const msdxm5221Data = {
  '24x16_4': Msdxm5221_24x16_4
};

export interface Msdxm5221Props extends SVGProps<SVGSVGElement> {
  /**
   * Icon variant to use.
   **/
  variant?: '24x16_4';
}

const Msdxm5221Component = ({
  variant = '24x16_4',
  ...rest
}: Msdxm5221Props) => {
  const Svg = msdxm5221Data[variant];

  return <Svg {...rest} />;
};

export const Msdxm5221 = React.memo(Msdxm5221Component);
Msdxm5221.displayName = 'Msdxm5221';
