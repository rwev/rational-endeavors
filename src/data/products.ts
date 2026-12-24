export interface Product {
  readonly number: string;
  readonly name: string;
  readonly tagline: string;
  readonly summary: string;
  readonly platform: string;
  readonly privacy: string;
  readonly packageName: string;
  readonly icon: string;
  readonly links: {
    readonly products: string;
    readonly overview: string;
    readonly privacy: string;
    readonly support: string;
  };
}

export const products: readonly Product[] = [
  {
    number: '01',
    name: 'ARC Ballistics',
    tagline: 'Offline external ballistics solver, DOPE table & reticle holdover instrument.',
    summary:
      'Offline external-ballistics calculation instrument for Android built for 3-DOF RK4 trajectory modeling, DOPE card generation, and interactive optical reticle holdover visualization. Runs 100% locally with zero permissions, zero ads, and zero tracking.',
    platform: 'Android',
    privacy: 'Zero permissions · 100% Offline',
    packageName: 'com.arcballistics.app',
    icon: '/images/arc-icon.png',
    links: {
      products: '/products/',
      overview: '/docs/arc-overview/',
      privacy: '/arc/privacy/',
      support: '/docs/support/',
    },
  },
];
