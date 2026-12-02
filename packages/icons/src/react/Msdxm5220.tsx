import React from 'react';
import type { SVGProps } from "react";

const Msdxm5220_16x16_4 = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" shapeRendering="crispEdges" viewBox="0 -0.5 16 16" {...props}><path stroke="silver" d="M8 2h1M7 3h2M6 4h1m1 0h1M4 5h2m2 0h1M4 6h2m2 0h1M4 7h2m2 0h1M4 8h2m2 0h1M4 9h2m2 0h1m-3 1h1m1 0h1m-2 1h2m-1 1h1" /><path stroke="#ff0" d="M12 2h1m-2 1h1m-1 4h2m-2 4h1m0 1h1" /><path stroke="#fff" d="M7 4h1M6 5h2M6 6h1" /><path stroke="gray" d="M7 6h1M6 7h2M6 8h2M6 9h2m-1 1h1" /></svg>;

export const msdxm5220Data = {
  '16x16_4': Msdxm5220_16x16_4
};

export interface Msdxm5220Props extends SVGProps<SVGSVGElement> {
  /**
   * Icon variant to use.
   **/
  variant?: '16x16_4';
}

const Msdxm5220Component = ({
  variant = '16x16_4',
  ...rest
}: Msdxm5220Props) => {
  const Svg = msdxm5220Data[variant];

  return <Svg {...rest} />;
};

export const Msdxm5220 = React.memo(Msdxm5220Component);
Msdxm5220.displayName = 'Msdxm5220';
