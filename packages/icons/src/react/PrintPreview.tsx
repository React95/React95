import React from 'react';
import type { SVGProps } from "react";

const PrintPreview_16x16_4 = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" shapeRendering="crispEdges" viewBox="0 -0.5 16 16" {...props}><path stroke="#000" d="M0 0h9M0 1h1m7 0h2M0 2h1m7 0h1m1 0h1M0 3h1m7 0h4M0 4h1m10 0h1M0 5h1m7 0h4M0 6h1m6 0h1m4 0h1M0 7h1m5 0h1m6 0h1M0 8h1m5 0h1m6 0h1M0 9h1m5 0h1m6 0h1M0 10h1m5 0h1m6 0h2M0 11h1m6 0h1m4 0h1M0 12h1m7 0h7M0 13h1m10 0h1m1 0h3M0 14h12m2 0h2" /><path stroke="#fff" d="M1 1h7M1 2h7M1 3h7M1 4h10M1 5h7M1 6h6M1 7h5m6 0h1M1 8h5M1 9h5m-5 1h5m6 0h1M1 11h6m6 0h1M1 12h7m-7 1h10" /><path stroke="silver" d="M9 2h1M9 6h2m-1 1h1M7 8h1m1 0h2m1 0h1M7 9h4m1 0h1m-5 1h2m-1 1h2" /><path stroke="gray" d="M8 6h1m2 0h1M7 7h1m3 0h1m-1 1h1m-1 1h1m-5 1h1m3 0h1m-4 1h1m2 0h1" /><path stroke="#0ff" d="M8 7h2M8 8h1m1 2h1" /></svg>;
const PrintPreview_24x24_4 = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" shapeRendering="crispEdges" viewBox="0 -0.5 24 24" {...props}><path stroke="#000" d="M2 2h12M2 3h1m10 0h2M2 4h1m10 0h1m1 0h1M2 5h1m10 0h1m2 0h1M2 6h1m10 0h5M2 7h1m14 0h1M2 8h1m10 0h5M2 9h1m9 0h1m5 0h1M2 10h1m8 0h1M2 11h1m7 0h1m9 0h1M2 12h1m7 0h1m9 0h1M2 13h1m7 0h1m9 0h1M2 14h1m7 0h1m9 0h1M2 15h1m7 0h1m9 0h1M2 16h1m8 0h1m8 0h1M2 17h1m9 0h1m5 0h4M2 18h1m10 0h10M2 19h1m14 0h1m2 0h4M2 20h16m3 0h3m-2 1h2" /><path stroke="#fff" d="M3 3h10M3 4h10m1 0h1M3 5h10m1 0h2M3 6h10M3 7h14M3 8h10M3 9h9m-9 1h8m6 0h1M3 11h7m-7 1h7m-7 1h7m-7 1h7m-7 1h7m-7 1h8m6 0h1M3 17h9m-9 1h10M3 19h14" /><path stroke="gray" d="M13 9h1m3 0h1m-6 1h1m5 0h2m-9 1h1m5 0h1m1 0h1m-3 1h1m-1 1h1m-1 1h1m-7 1h1m7 0h1m-8 1h1m5 0h2m-7 1h1m3 0h1" /><path stroke="silver" d="M14 9h3m-2 1h2m-4 1h4m1 0h1m-8 1h1m1 0h4m1 0h2m-9 1h6m2 0h1m-9 1h6m2 0h1m-8 1h5m1 0h1m-6 1h2m-1 1h3" /><path stroke="#0ff" d="M13 10h2m-3 1h1m-1 1h1m5 1h1m-1 1h1m-2 1h1m-3 1h2" /></svg>;

export const printPreviewData = {
  '16x16_4': PrintPreview_16x16_4,
  '24x24_4': PrintPreview_24x24_4
};

export interface PrintPreviewProps extends SVGProps<SVGSVGElement> {
  /**
   * Icon variant to use.
   **/
  variant?: '16x16_4' | '24x24_4';
}

const PrintPreviewComponent = ({
  variant = '16x16_4',
  ...rest
}: PrintPreviewProps) => {
  const Svg = printPreviewData[variant];

  return <Svg {...rest} />;
};

export const PrintPreview = React.memo(PrintPreviewComponent);
PrintPreview.displayName = 'PrintPreview';
