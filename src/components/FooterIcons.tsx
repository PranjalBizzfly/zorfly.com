/**
 * Social and payment marks for the footer, drawn inline so the footer needs no image requests.
 * The payment marks are simplified badges of the card brands; replace them with the official artwork if brand
 * guidelines require it.
 */

export const SOCIAL_LINKS: { label: string; href: string; path: string }[] = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/",
    path: "M13.5 21v-7.5H16l.5-3h-3V8.6c0-.9.3-1.5 1.6-1.5H16.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3Z",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/",
    path: "M12 7.4A4.6 4.6 0 1 0 12 16.6 4.6 4.6 0 0 0 12 7.4Zm0 7.6a3 3 0 1 1 0-6 3 3 0 0 1 0 6Zm5.9-7.8a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0ZM21 8.2c-.1-1.5-.4-2.8-1.5-3.8S17.3 3.1 15.8 3C14.2 2.9 9.8 2.9 8.2 3 6.7 3.1 5.4 3.4 4.4 4.5S3.1 6.7 3 8.2c-.1 1.6-.1 6 0 7.6.1 1.5.4 2.8 1.5 3.8s2.3 1.3 3.8 1.5c1.6.1 6 .1 7.6 0 1.5-.1 2.8-.4 3.8-1.5s1.3-2.3 1.5-3.8c.1-1.6.1-6 0-7.6Zm-2 9.1a3.1 3.1 0 0 1-1.7 1.7c-1.2.5-4 .4-5.3.4s-4.100.1-5.300-.4a3.100 3.100 0 0 1-1.700-1.700c-.5-1.200-.4-4-.4-5.300s-.1-4.100.4-5.300A3.100 3.100 0 0 1 6.700 5.000c1.200-.5 4-.4 5.300-.4s4.100-.1 5.300.4A3.100 3.100 0 0 1 19 6.700c.5 1.200.4 4 .4 5.300s.1 4.100-.4 5.300Z",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/",
    path: "M6.9 9.4H3.8V20h3.1V9.4ZM5.4 4.2a1.8 1.8 0 1 0 0 3.600 1.800 1.800 0 0 0 0-3.600ZM20.200 13.600c0-3.200-1.700-4.400-4-4.400-1.800 0-2.600 1-3 1.700V9.400h-3.100V20h3.100v-5.900c0-1.500.3-3 2.200-3s1.900 1.700 1.900 3.100V20h3.100l-.2-6.400Z",
  },
  {
    label: "X",
    href: "https://x.com/",
    path: "M17.800 3.500h3L14.200 11l7.800 9.500h-6.100l-4.800-5.800-5.400 5.800H2.700l7.100-8L2.300 3.500h6.200l4.300 5.300 5-5.300Zm-1.100 15.200h1.700L7.700 5.200H5.900l10.800 13.500Z",
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/",
    path: "M21.600 7.200a2.500 2.500 0 0 0-1.800-1.800C18.200 5 12 5 12 5s-6.200 0-7.800.4A2.500 2.500 0 0 0 2.400 7.200C2 8.800 2 12 2 12s0 3.200.4 4.800a2.500 2.500 0 0 0 1.800 1.800C5.800 19 12 19 12 19s6.200 0 7.800-.4a2.500 2.500 0 0 0 1.800-1.800C22 15.200 22 12 22 12s0-3.200-.4-4.800ZM10 15V9l5.200 3L10 15Z",
  },
];

export function SocialIcons() {
  return (
    <ul className="foot-social">
      {SOCIAL_LINKS.map((s) => (
        <li key={s.label} data-net={s.label.toLowerCase().replace(/[^a-z]/g, "")}>
          <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`Zorfly on ${s.label}`}>
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d={s.path} />
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}

const CARD_BOX = { viewBox: "0 0 50 32", role: "img" } as const;

const PAYMENTS: { label: string; svg: React.ReactNode }[] = [
  {
    label: "Mastercard",
    svg: (
      <svg {...CARD_BOX} aria-label="Mastercard">
        <rect width="50" height="32" rx="4" fill="#fff" />
        <circle cx="20" cy="16" r="8.500" fill="#eb001b" />
        <circle cx="30" cy="16" r="8.500" fill="#f79e1b" />
        <path d="M25 9.600a8.500 8.500 0 0 1 0 12.800 8.500 8.500 0 0 1 0-12.800Z" fill="#ff5f00" />
      </svg>
    ),
  },
  {
    label: "Maestro",
    svg: (
      <svg {...CARD_BOX} aria-label="Maestro">
        <rect width="50" height="32" rx="4" fill="#fff" />
        <circle cx="20" cy="16" r="8.500" fill="#e5232b" />
        <circle cx="30" cy="16" r="8.500" fill="#0099df" />
        <path d="M25 9.600a8.500 8.500 0 0 1 0 12.800 8.500 8.500 0 0 1 0-12.800Z" fill="#7375cf" />
      </svg>
    ),
  },
  {
    label: "Diners Club",
    svg: (
      <svg {...CARD_BOX} aria-label="Diners Club">
        <rect width="50" height="32" rx="4" fill="#fff" />
        <circle cx="25" cy="16" r="9.500" fill="#0079be" />
        <circle cx="25" cy="16" r="7" fill="#fff" />
        <path d="M22 10.200v11.600a6 6 0 0 1 0-11.600Zm6 11.600V10.200a6 6 0 0 1 0 11.600Z" fill="#0079be" />
      </svg>
    ),
  },
  {
    label: "PayPal",
    svg: (
      <svg {...CARD_BOX} aria-label="PayPal">
        <rect width="50" height="32" rx="4" fill="#fff" />
        <path d="M20.500 8h6.200c2.700 0 4.300 1.600 3.800 4.200-.6 3.100-2.600 4.500-5.300 4.500h-1.700l-.9 5.300h-3.200L20.500 8Z" fill="#003087" />
        <path d="M23.500 11h5c2.600 0 4 1.500 3.500 4-.6 3-2.600 4.300-5.200 4.300h-1.500l-.8 4.700h-3L23.500 11Z" fill="#009cde" opacity=".9" />
      </svg>
    ),
  },
  {
    label: "American Express",
    svg: (
      <svg {...CARD_BOX} aria-label="American Express">
        <rect width="50" height="32" rx="4" fill="#006fcf" />
        <text x="25" y="14.500" textAnchor="middle" fontSize="7.500" fontWeight="800" fill="#fff" fontFamily="Arial, sans-serif">AMERICAN</text>
        <text x="25" y="23.500" textAnchor="middle" fontSize="7.500" fontWeight="800" fill="#fff" fontFamily="Arial, sans-serif">EXPRESS</text>
      </svg>
    ),
  },
  {
    label: "Visa",
    svg: (
      <svg {...CARD_BOX} aria-label="Visa">
        <rect width="50" height="32" rx="4" fill="#fff" />
        <text x="25" y="21.500" textAnchor="middle" fontSize="15" fontWeight="800" fontStyle="italic" fill="#1a1f71" fontFamily="Arial, sans-serif">VISA</text>
      </svg>
    ),
  },
];

export function PaymentIcons() {
  return (
    <div className="foot-pay-wrap">
      <span className="foot-label">We Accept</span>
      <ul className="foot-pay">
        {PAYMENTS.map((p) => (
          <li key={p.label}>{p.svg}</li>
        ))}
      </ul>
    </div>
  );
}
