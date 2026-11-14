export type OenexaProductId =
  | 'portal'
  | 'exchange'
  | 'wallet'
  | 'pay'
  | 'chain'
  | 'ai'
  | 'oengo'
  | 'security'
  | 'docs';

export interface OenexaEcosystemLink {
  id: OenexaProductId;
  label: string;
  href: string;
  description: string;
}

export interface EcosystemUrlOverrides {
  portal?: string;
  exchange?: string;
  wallet?: string;
  pay?: string;
  chain?: string;
  ai?: string;
  oengo?: string;
  security?: string;
  docs?: string;
}

export function buildEcosystemLinks(overrides: EcosystemUrlOverrides = {}): OenexaEcosystemLink[] {
  return [
    {
      id: 'portal',
      label: 'Portal',
      href: overrides.portal || 'https://app.oenexa.com',
      description: 'Unified OENEXA Customer Entry Portal',
    },
    {
      id: 'exchange',
      label: 'Exchange',
      href: overrides.exchange || 'https://exchange.oenexa.com/trade',
      description: 'Spot & Institutional Trading Terminal',
    },
    {
      id: 'wallet',
      label: 'Wallet',
      href: overrides.wallet || 'https://wallet.oenexa.com/wallet',
      description: 'Custodial & ONXC Quantum Wallet',
    },
    {
      id: 'pay',
      label: 'Pay',
      href: overrides.pay || 'https://pay.oenexa.com/pay',
      description: 'OENXA Tri-Rail Checkout & Invoices',
    },
    {
      id: 'chain',
      label: 'Blockchain',
      href: overrides.chain || 'https://explorer.oenexa.com',
      description: 'OENXA L1 Explorer & RPC Console',
    },
    {
      id: 'ai',
      label: 'OENXA AI',
      href: overrides.ai || 'https://ai.oenexa.com',
      description: 'Autonomous AI Studio & Agent OS',
    },
    {
      id: 'oengo',
      label: 'OENGO',
      href: overrides.oengo || 'https://oengo.oenexa.com',
      description: 'OENGO Commerce & Courier Network',
    },
    {
      id: 'security',
      label: 'Security Center',
      href: overrides.security || 'https://app.oenexa.com/security',
      description: 'OENXA ID Sessions, MFA & KYC Tier',
    },
    {
      id: 'docs',
      label: 'Docs',
      href: overrides.docs || 'https://docs.oenexa.com',
      description: 'Developer Docs & Curriculum',
    },
  ];
}
