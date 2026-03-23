declare module '@skyscanner/backpack-web/bpk-component-price' {
  import type { ComponentType } from 'react';
  export const SIZES: { xsmall: string; small: string; medium: string; large: string };
  export const ALIGNS: { left: string; right: string };
  interface BpkPriceProps {
    price: string;
    size: string;
    previousPrice?: string | null;
    leadingText?: string | null;
    trailingText?: string | null;
    align?: string;
    className?: string | null;
    icon?: any;
  }
  const BpkPrice: ComponentType<BpkPriceProps>;
  export default BpkPrice;
}

declare module '@skyscanner/backpack-web/bpk-component-icon/sm/tick' {
  import type { ComponentType, SVGProps } from 'react';
  const BpkSmallTickIcon: ComponentType<SVGProps<SVGSVGElement>>;
  export default BpkSmallTickIcon;
}

declare module '@skyscanner/backpack-web/bpk-component-icon/sm/long-arrow-right' {
  import type { ComponentType, SVGProps } from 'react';
  const BpkSmallLongArrowRightIcon: ComponentType<SVGProps<SVGSVGElement>>;
  export default BpkSmallLongArrowRightIcon;
}
