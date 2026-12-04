import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function base({ size = 15, ...props }: IconProps) {
  return {
    width: size,
    height: size,
    viewBox: '0 0 20 20',
    fill: 'none',
    'aria-hidden': true as const,
    focusable: 'false' as const,
    ...props,
  };
}

export function EyeIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path
        d="M1.8 10S4.9 4.8 10 4.8 18.2 10 18.2 10 15.1 15.2 10 15.2 1.8 10 1.8 10Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="10" cy="10" r="2.6" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function EyeOffIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path
        d="M3.2 6.4C2.2 7.5 1.8 10 1.8 10s3.1 5.2 8.2 5.2c1.5 0 2.8-.4 3.9-1M8.1 5.1c.6-.2 1.2-.3 1.9-.3 5.1 0 8.2 5.2 8.2 5.2s-.7 1.2-2 2.4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M8.4 8.4a2.3 2.3 0 0 0 3.2 3.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M3 3l14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function CopyIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="7" y="7" width="9.2" height="9.2" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M13 4.6V4a1.4 1.4 0 0 0-1.4-1.4H4.8A1.4 1.4 0 0 0 3.4 4v6.8A1.4 1.4 0 0 0 4.8 12h.6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path
        d="M4 10.6 8.2 14.6 16 5.6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function RenewIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path
        d="M16.4 10a6.4 6.4 0 1 1-1.9-4.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M16.6 2.6v3.6h-3.6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function BrokerIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="7.2" cy="7" r="2.8" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M2.4 16.2c0-2.4 2.2-4 4.8-4 1 0 1.9.2 2.6.6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path d="M14.4 10.6v5.4M11.7 13.3h5.4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function DownloadIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M10 3v8.4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path
        d="m6.6 8.6 3.4 3.4 3.4-3.4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M3.6 14.2v1.2a1.6 1.6 0 0 0 1.6 1.6h9.6a1.6 1.6 0 0 0 1.6-1.6v-1.2"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function GuideIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path
        d="M4 3.6h8.4A2.6 2.6 0 0 1 15 6.2v10.2H6.2A2.2 2.2 0 0 1 4 14.2V3.6Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M7 7.4h4.6M7 10.4h3.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}
