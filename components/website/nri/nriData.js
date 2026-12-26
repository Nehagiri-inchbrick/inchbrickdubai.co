// NRI Corner — Data

export const NRI_HERO = {
  eyebrow: 'NRI Spotlight · Built for Overseas Buyers',
  title: 'Invest in Dubai from',
  titleHighlight: 'Anywhere in the World',
  sub: 'Tax-free ownership. Strong rental yields. Dedicated NRI desk. Remote-friendly process.',
  primaryCta: { label: 'Explore Properties', href: '/off-plan-properties-in-dubai' },
  secondaryCta: { label: 'Book NRI Consultation', href: '/contact-us' },
  image: '/images/banners-home.png',
  stats: [
    { label: 'Capital Growth', value: '+18.2%', icon: 'fas fa-chart-line' },
    { label: 'Rental Yield', value: '7–9%', icon: 'fas fa-home' },
    { label: 'Tax on Property', value: '0%', icon: 'fas fa-percent' },
  ],
};

export const NRI_MARKET_PULSE = [
  {
    icon: 'fas fa-chart-bar',
    value: '+18.2%',
    label: 'Price Momentum',
    desc: 'Weighted average growth across premium corridors',
    color: 'gold',
  },
  {
    icon: 'fas fa-key',
    value: '7–9%',
    label: 'Rental Yield',
    desc: 'Gross annual rental yield on ready properties',
    color: 'teal',
  },
  {
    icon: 'fas fa-shield-alt',
    value: '100%',
    label: 'Escrow-Backed',
    desc: 'RERA-escrow secured developer payments',
    color: 'copper',
  },
  {
    icon: 'fas fa-handshake',
    value: '0%',
    label: 'Property Tax',
    desc: 'No income tax, no capital gains tax in UAE',
    color: 'purple',
  },
];

export const NRI_JOURNEY = [
  {
    step: '01',
    icon: 'fas fa-search',
    title: 'Discover',
    desc: 'Curated shortlists handpicked for your budget, lifestyle and ROI goals.',
  },
  {
    step: '02',
    icon: 'fas fa-balance-scale',
    title: 'Compare',
    desc: 'Side-by-side price, payment plan and ROI comparison across projects.',
  },
  {
    step: '03',
    icon: 'fas fa-video',
    title: 'Virtual Tour',
    desc: 'Live video walkthroughs and 3D site tours — no flight needed.',
  },
  {
    step: '04',
    icon: 'fas fa-file-contract',
    title: 'Verify',
    desc: 'Legal due diligence, RERA verification and developer checks done for you.',
  },
  {
    step: '05',
    icon: 'fas fa-credit-card',
    title: 'Book',
    desc: 'Secure via NRE/NRO account, wire transfer or international card — fully remote.',
  },
  {
    step: '06',
    icon: 'fas fa-building',
    title: 'Manage',
    desc: 'Handover support, rental management and resale assistance from our NRI desk.',
  },
];

export const NRI_CORRIDORS = [
  {
    id: 'downtown',
    name: 'Downtown Dubai',
    tag: '#1 Luxury',
    tagTone: 'gold',
    entryPrice: 'AED 1.8M',
    growth: '+24.5%',
    yield: '7.2%',
    image: '/images/s3.jpg',
    href: '/location-in-dubai/downtown-dubai',
    desc: 'Burj Khalifa views, iconic address, ultra-high rental demand.',
  },
  {
    id: 'marina',
    name: 'Dubai Marina',
    tag: 'Waterfront',
    tagTone: 'teal',
    entryPrice: 'AED 900K',
    growth: '+17.0%',
    yield: '8.1%',
    image: '/images/intent/invest.jpg',
    href: '/location-in-dubai/dubai-marina',
    desc: 'Beachfront living, yacht club access, strong short-term rental market.',
  },
  {
    id: 'bay',
    name: 'Business Bay',
    tag: 'High ROI',
    tagTone: 'copper',
    entryPrice: 'AED 750K',
    growth: '+21.3%',
    yield: '8.8%',
    image: '/images/s6.jpg',
    href: '/location-in-dubai/business-bay',
    desc: 'Commercial hub, canal-front apartments, best ROI-to-price ratio.',
  },
  {
    id: 'palm',
    name: 'Palm Jumeirah',
    tag: 'Ultra Luxury',
    tagTone: 'dark',
    entryPrice: 'AED 3.2M',
    growth: '+12.6%',
    yield: '6.5%',
    image: '/images/c2.jpg',
    href: '/location-in-dubai/palm-jumeirah',
    desc: 'Iconic island address, private beach access, prestige resale value.',
  },
];

export const NRI_TAX_TABS = [
  {
    id: 'taxation',
    label: 'Taxation Essentials',
    icon: 'fas fa-receipt',
    items: [
      {
        icon: 'fas fa-file-invoice-dollar',
        title: 'No Property Tax in UAE',
        desc: 'Unlike India, the UAE levies zero annual property tax on residential holdings. You keep more of your investment.',
        badge: '0% P.A.',
        badgeColor: 'green',
      },
      {
        icon: 'fas fa-coins',
        title: 'TDS on Rental Income (India)',
        desc: 'Rental income from your Dubai property may be taxable in India under FEMA rules depending on your NRI status.',
        badge: '30% Flat',
        badgeColor: 'red',
      },
      {
        icon: 'fas fa-exchange-alt',
        title: 'Repatriation of Funds',
        desc: 'NRIs may repatriate sale proceeds and rental income through NRE/NRO accounts subject to RBI guidelines.',
        badge: 'FEMA OK',
        badgeColor: 'blue',
      },
    ],
  },
  {
    id: 'services',
    label: 'NRI Services',
    icon: 'fas fa-concierge-bell',
    items: [
      {
        icon: 'fas fa-headset',
        title: 'Dedicated NRI Desk',
        desc: 'A single point of contact speaks your language, understands your timezone and manages end-to-end coordination.',
        badge: '24/7',
        badgeColor: 'gold',
      },
      {
        icon: 'fas fa-file-signature',
        title: 'Power of Attorney',
        desc: 'Register a POA remotely through a UAE consulate so a trusted representative can act on your behalf at closing.',
        badge: 'Remote',
        badgeColor: 'teal',
      },
      {
        icon: 'fas fa-university',
        title: 'Home Loan Assistance',
        desc: 'We connect you with UAE and Indian banks offering NRI mortgages at competitive rates with minimal documentation.',
        badge: 'Up to 75% LTV',
        badgeColor: 'copper',
      },
    ],
  },
  {
    id: 'checklist',
    label: 'Pre-Purchase Checklist',
    icon: 'fas fa-clipboard-check',
    items: [
      {
        icon: 'fas fa-passport',
        title: 'Valid Passport & Visa',
        desc: 'Ensure your passport is valid for at least 6 months. A tourist visit visa suffices for property purchase in Dubai.',
        badge: 'Required',
        badgeColor: 'red',
      },
      {
        icon: 'fas fa-search-dollar',
        title: 'RERA Developer Check',
        desc: "Verify the developer and project are registered with Dubai's Real Estate Regulatory Authority before paying.",
        badge: 'RERA',
        badgeColor: 'blue',
      },
      {
        icon: 'fas fa-landmark',
        title: 'NRE/NRO Account Ready',
        desc: 'Open or link your NRE/NRO account to ensure seamless international wire payments compliant with FEMA norms.',
        badge: 'FEMA',
        badgeColor: 'gold',
      },
    ],
  },
];

export const NRI_FAQS = [
  {
    q: 'Can NRIs buy property in Dubai?',
    a: 'Yes. NRIs (Non-Resident Indians) can freely purchase freehold property in designated Dubai freehold zones without any government approval. The process is straightforward and can be completed entirely remotely.',
  },
  {
    q: 'What documents do NRIs need to buy property in Dubai?',
    a: 'You need a valid passport copy, a signed MOU (Memorandum of Understanding), and proof of payment via bank transfer. No UAE visa is mandatory for property purchase.',
  },
  {
    q: 'Can rental income be sent back to India?',
    a: 'Yes. Rental income can be repatriated to India through NRE/NRO accounts under FEMA regulations. NRO accounts can remit up to USD 1 million per financial year after tax.',
  },
  {
    q: 'Is a Physical visit required to buy in Dubai?',
    a: 'No. Through our dedicated NRI desk, you can shortlist, tour (via live video), negotiate, sign documents (via POA or digital signature) and complete payment — all remotely.',
  },
  {
    q: 'Are NRI home loans available for Dubai property?',
    a: 'Yes. Several Indian and UAE banks offer NRI mortgages for Dubai properties. Typically up to 75% LTV is available with competitive rates linked to EIBOR or fixed terms.',
  },
  {
    q: 'How is rental income taxed in India for NRIs?',
    a: 'Rental income from UAE property is taxable in India at the applicable income tax slab rate for NRIs. TDS of 30% may apply on Indian-sourced rentals but income from UAE is generally exempt in UAE itself.',
  },
];

export const NRI_TESTIMONIALS = [
  {
    id: 1,
    name: 'Rajesh Sharma',
    location: 'London, UK',
    text: 'InchBrick made the entire process seamless. I bought a 2BHK in Business Bay entirely remotely — from shortlisting to payment in just 3 weeks.',
    rating: 5,
    avatar: '/images/team/t1.jpg',
    property: 'Business Bay Apartment',
  },
  {
    id: 2,
    name: 'Priya Menon',
    location: 'Toronto, Canada',
    text: 'As an NRI, I was worried about legal compliance. Their FEMA expertise and NRI desk gave me complete confidence. ROI has been exceptional.',
    rating: 5,
    avatar: '/images/team/t2.jpg',
    property: 'Dubai Marina Studio',
  },
  {
    id: 3,
    name: 'Anil Kapoor',
    location: 'Singapore',
    text: 'Live virtual tour was brilliant. The dedicated manager handled everything — from RERA checks to bank transfer guidance. Truly world-class service.',
    rating: 5,
    avatar: '/images/team/t1.jpg',
    property: 'Downtown Dubai 1BHK',
  },
];

export const NRI_PRE_FOOTER = {
  title: 'Your Dubai Investment Starts Here',
  subtitle: 'Talk to our NRI specialist today — zero pressure, complete guidance.',
  primary: { label: 'Book Free NRI Consultation', href: '/contact-us' },
  secondary: { label: 'Browse Dubai Properties', href: '/off-plan-properties-in-dubai' },
  image: '/images/s6.jpg',
};
