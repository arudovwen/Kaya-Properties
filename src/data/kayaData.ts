import { INTEGRATIONS } from '../config/integrations';

export type PageRoute =
  | 'home'
  | 'about'
  | 'offers'
  | 'estate-detail'
  | 'book'
  | 'testimonials'
  | 'get-started'
  | 'book-consultation'
  | 'contact'
  | 'privacy';

export const WHATSAPP_NUMBER = INTEGRATIONS.whatsappNumber;
export const WHATSAPP_DESK_NUMBER = INTEGRATIONS.whatsappDeskNumber;

export function buildWhatsAppUrl(message?: string, num = WHATSAPP_NUMBER): string {
  const base = `https://wa.me/${num}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const IMAGES = {
  logo: '/assets/brand/kaya-logo.png',
  logoLight: '/assets/brand/kaya-logo-light.png',
  ellaHomePortrait:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCMC5JIaX45rhSgSc-JIm7wCm77ma1UjZLix94cIK9YbEV_fRaL7kdn2fNcOXWNmPC3oy_-IDQTDjXlA5bRrh0wPioKM1aa8aQeEwnDWqsOMC2jRDRWmwxtRCzuovilGdersg-52lUR5Tx4QqbW7FLAJ_CTnsBwPjsyFWHUGx889VsP5mtfTAWVE43BcLMvNBNZ1rLmhQCauV0gFiSgt_X6Yl7Q6EDP1PzBRaGP6PWT',
  ellaAboutPortrait:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuB3gLvaYCKpXE7uOPd6t5EZyaxRhwCAVQEs0XxyzBI-sN0vs3TBqEWKRrAnDO2CPUykOlEIYDc5VnZ7x2g1ELhoHfcdUHgDjHKqS2hG_s2f5DhoeiLvGDycl5O-F5h8mQcDIof3lg5zoNNzrya07GjfFf9zeHPaV6NMeayKoxhy7cd7s0jAV2NEkCvRWEVHWzB7xof2AykduQioo9XMGaD7wUvJc9CI46YjVR0w_sWY',
  ibileHome:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDAnp9UykQgtGQujRuvny6xo7epoK2Y4V_OGmO8dfYqgpGDa0BouK7W7BBXjqFQVavXPacrl0qUFkG5rowd0LbEsvffiU0uqMgQReyHRQB_Yl-441rspJejWkwBVKDkdBAMQf2pojLhyeKnBrRoB1Obah6ZyV8Urlo3DlP0ko55pe7EdNPz50k5btQ5EhqogmLzLLVcEOUWBaZGQKfcc43ZWfOGz15Zrd6SOO7C5FEF',
  gaffordHome:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDsc6jt710jhnn8sffDmByL20UOk6JRSxJ9NGxKoYGC4_hQG7rSxwB_iBvh1i9Tsr3vaa-_1GNe8vphyLNSZDCatEtW2rVbXXgpe-PD4QDmYKlbLa_KoQn09JhIXniYpZq8RAM0FqWchZOz5EDRDN9mPu7kKj1T6XcD2ac6UW8jT0mHX6mILTB5L33Pi4gLYRno6bWBQuIFRd0Mdwqey4v3SFIBar3O_iWnlXLy3LY3',
  solaceHome:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuC4Zuk_FB4-jb9FVODdCQikKwzukvdzvaGl8NCBA4zzub5E2jQjc22B5PnKQq5ydm0nFS7jg_9fZ_U1WBx5Wt9ZAG4bX4M-DNgW1aMetqOQNW7ni4DUnjzYHO4nAcNlFVfuKK8IPsAofRXAylrvri77BS-9sA6RA2KcVrGMy9Q8_rYndz-R-_9nbrqBdbQmNIeCfiXbLfTPufXg17CW0JknOUQFtPP5PzzfI3DVMKDo',
  ibileOffer:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDoLR4Yb6r-RmvI-zcszzjfw0ccH5aXzkPayB_0UaCl59QACd2fB_jgG23FXkKDg06lMNYmVdDLLHgLFyg1BpR8qhRRcflScB-45WOmqE1AaGxjQ7AYq6l89AIQM92Ym0Ob4PMBfEYg-HGflhFAmJq3Q-YVBWwzHGHK0mk3gq6O5swRaNhO9FOlNRhl56sl_r43OBu2Y_9p2NH3WF4ZQE-NzRw-wkOAPf5Ql1XYWfAd',
  gaffordOffer:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDm_qqO5jZ_ZYO_4KzJTAfI0jPpJw7LV0ajjjmf8K4mr76zm4eThy0nNJN7QL36nvRkNw5QC37SiZhOJnFBCjLOOgjuFINqiKsWFZyBHWQkYi0eUk21Up6AhgSoXe5uaZYDapSAkmHFd2wv2GujOExIv23pm-ApJPz8zSIX8al6fWvAh63yuuItUpCJc6nDba_XwxBK9eVAYChy7emmPy--IPMUgSm77qSa3ZWxtp5a',
  solaceOffer:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuB-BEhHF32xM5Kn0NsjknFL2yT9uzyGQP-lrpZxQYZSNZu-Dx0kq6d9pSoG1IHqKD6Gu1ylSYvJF9wSgA-nYk3OUdYQTmNZCspuKSpJn7Gj_C5aGph9Rxv2slZBUOFzZxQrqtrvTX6GVrn3drj9ZKgrGm0dcWWfJEQkYUW2ghR266k-qfNOQ8Q7ShIPtInA6pZb4pEggbAYpWPPXA_Dq3f2Sg6XzZJfCygkcKk9nPWv',
  solaceBungalows:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuB9sGeOGMeNMiJgEeywtvPE01Ix6hREI1lQ7WlX9lDMvd0v5FDvwu_zSsW8vVJUGlJ7bfRjJS6uTRmMWa6NICmXYrH1Rc-un3P2uTVLrW8ptqePxExmgIv3lPC7JA1WeyQFmb1hveKXLLUXTjBspw4Dd7B9ra0tWWstduYedGujjfl3DBW8nZMOtLsSOX_14fEN9-CSA3EMQzIolAzSv7Run2EuRbZbu-E4UiZmmtb0',
  bookCoverHome:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBFYz4XBw7O2ssrDa4tkGEmLn86S1vqvFLdkDBVFxdkv3fBdocTvpbS6iF4UXGC_zlOI_7goRd9whZDX4B7PUqzzX5h5DLVhbwULtU33pU1RwPcT4deLmaT82paeSL9LSPv6oI94R5qnzXPsmREAmhOhMbrR6v1MiZm0s-8hj-45BGsDk4d1ny-6Sulx9p-DI97La7hlswtZsT_6XmrZHbsiVgFHFBjH_Av5yX1N9oz',
  bookCoverPage:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBhqre6ihkoidy2FuMuWRfiVXk4lywIEYxrfPliZp1Vf9J9Ywik-3NR6RwISPEnUOC0TehD3IdYk8HyqYr35dlznyFNlZbvWoRocRgtS0qEnOHb_Ed_8glpv8EXsTqlQmbCljpRKH9KqR8Y4RyrVCGh6UqmOO8phhNN9Y3h-Prpj0Fe3L_d6_sHipDYyCoAxj2ttWrIGgaNnB_gm9IId5u-KomYy2SrPE250d06WSfM',
  teamLukman:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDUhquFoLHxLj9R25vBrvFqXnOMb5SHDoMhYy7X9tiDCDt7TUMb4AYjzmzGlrpPUZ1ne2mwOq3sErO_EO7J7AdIxMmISgUvH0vex5PGSq45ma2E4FwbG3VVKVLCZtP3mfYPn1T4N2buGbAXns1kFd7OOviqDy-486myGHxINe85y1XVQsX1NSft9IXeHWp8hj2mIogJIMnrjOuK-iklJoITg3bqTf2RP1LgrcHkYdPw',
  teamNkemdilim:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBmVwM7_4Fg2PebCzo0gSl5Yay9qssi5_5ApJwUAws6fmAzNHlImtsajGYl6iqoT65rD12XOVHQgIXGdHzL-U9iptGqF7boudHgkciFh4I0aGpd9EHKJSpEYY4VPlcmFzzuWVx3kbSCPGJJfSlsn0v4cnuVWgIXRcztyYO2BiWF4SyZHGxfle7t8gnCCMAWV_okDsyoKEtSIrBZeV0tKCI1kPaIkPGsJsKOf1lO__cm',
  teamBisi:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuD3FP4rFyAQMU5WndrjksCc6oZ-ivpc5VgM3YZHTuZ8ic4DQkDOIYW6V1Y9csJMzO0mY8gTmZrAbz51MIygVNXgevlTrSZHUdEWyS5Km-nQguzBtU6CoY8bJcbBUWP7H_bYhex_6oMRaZ_QGQQTHQjoKCPKriwxPCKDL2D7UIvAms4pBmdziujRh4XUBDvvtMUkM8_vC9dYCylTNmGT7EdwVM6ztMXyyGaVjkGdIVRm',
  teamTolani:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCz8UKogbIS2TA2nkoDpH0l13yC-dfvCKJMkHOVOVNV_mPypxeL80JDAAw-fuo5061YfMDClTZggVqVEY-7nFnjTNFT3gzhfGvKo5cCDIeyH7SOJqHL6JcDLlYI0QsFssBGKw2DHiJizoyaMIvKXtuUOBAeZ1oc9VwyJsAaQmG4Pilm4j61JC_uRJ3ciSAG_2MnE-dF2svjcSx2qPDKgwgz4z9C2BL-q5pQ53XJ0JBP',
  ibileDroneMain:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDPz43p7ddIdxuh1CQixRTMXM7sePk-6qk4__RqS1oFgD9zQ7pJ7q6QWy2qNVLH710y_Ad55cjUFNrFrhilMedhrpGJfxo6s8U08Hp_zVwvktgRp6e0hZCM88Sr_p86VXCEphvMThRqDTj6_1pFLMGOzBBq_WHN3iaUU28GbjXxObNwNKh2Nipm4NYlB-0pKmGzBOFXEwmJgglOAOtPwx8RhK9-JaV0NaD9kkWiokTs',
  ibileGatehouse:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBKBAfuQXJMe_oS8vSNp3zDm4fsKsqIJL-3PV3ie-ERkXywp_xT92W5QU5-vJDpYxvd7aF4mDCsDl0zQeEB_ObNguZrOs_b2_xK5EADFkSyhDE0r5Fdy8-xXakPpFtV5GcgX1_76rGQtgoJBPpC2xYmOPj3gcHmqBL8rWElchTErCKNohlFY6Ak6IkhK7H7nP9LQVEqWmSTgih3v63ad_wGwC0x4-LHoBA3Rxw9DP2j',
  ibilePavers:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDBgAfPVs-eVwyuzhJnWVWU2XfKbyadN1tIdxOYq-qZ7mgmfIsZrVSuWbH93dESIXNJICJMNq2yYo8Zus2H_apY_eHVbT6I3CjAnvyWZoLF166R3MDbbQfu45mADLhPiFTixjDfrllEw6DxuKmD9V1ORtl0B1syBWzC8PU2uyy3wat0S1g1n_TNA93jFsuiSajjKk1R9FlJci9VCQir-XKgeteoDfdcTAdKwM8Bhli1',
  ibileDryLand:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAU_caon_aCTg-6a9H9GPy_XBncLfoLyLr8jQI7gh5aCCNG5IV5fBrJuXcn_7vUVUQOs9C95RFwGUzfZpkB9xuCIZKq9wo0fdKbFX9X-Tdaj6V7XVXYX_s_H_Feeb9gxMponDw8sXGvAC-Iac-Yz9qqcEa_UeufVHCXpdcAG6mjsk-FEX8JfrbQe4uNCcvqSzpwUOPY_NqarqW7Y8RPDn6HsYaQJymxQbSJ6qdHVCah',
  ibileMap:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuD9f29SgMUt_6jHkJQej-HgKMkaeJclpJz1WdgQDsFWmCwc7L-OIY33gBA6QNkgVbWreCCgvrfEgVZw059vHU-ynESkUK6VeTyVJcnO9fuTJvfyIcBcvdAkQSv6UMRS6zSe3lpUrZmcqyf3KIdd4VtsMszb2srqVESiKx-yUqiWLtLgaj5MZ3RuNHxv42CoqeDdNr9wjrlFVBqKYZvVfii5jmf0OJDG4-7nrvp4IV_M',
  testimonialVideo1:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCw_Hkk7i8PvHUaKL3ROBGghCdjIkx3d6bnsgWtS4_dyPz8pzPCceJl33Dnsvtq1mHjJN6rn2LNJR42vu2-KyA7h_kOVJxBD3fndB48wk0Wx5ak830fEetMf-Cp-O9dXYoaLM_ma2dgi55Vay61v_C22iSzu10zsa9kncyE5edxSUAERT7cBn7_p6RoHqaDs4FvauhIFEg21JflH5wI-gD57WwU86P-l5CB3gyAb0Oy',
  testimonialVideo2:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDESjyjI34vEqkMWsROgXLD6ZQU-u03e2xgPLw5UuVvp4RnFYd5gh2joTPsvVExjshbItVCm6zrde8zydP7ZeFPsWdKjJuTIkPHdwRFi2FAGwCkY7dzBc3IGNsijS92N_c3eML-CAUMHHr46VA17kD4U6E9vKlIl2QOdNDVfiHNxu2Yr1XPGBbu7i8p-edNSd2xcvAvxM7yveQJm68-nE9rdzikq27K2yteM4Bsbi65',
  testimonialVideo3:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuABrqB3CQ53DWfWtbbK0qRbcdzkNH7l9PeE_-4OjXqdZVK6vpzaSdAi5JmSaS3YF3rHMdSMzE5GAblwSyGDVvR0-fNEkONdMyoa0rwUFjaMRyIf82Vn1JJpc1ihGxMPjyduuQF3HmACvI3xNVJdNvz93nNsLJtJ0S2PyBqZyu6I-SxoXuCOIvH6dRrrrbOZN8ie4B5kpBETPnKmwWJXbMyerDYCY6qk-EK6Gcn72T_o',
  getStartedEstate:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDP2AHM8ykN-B1lvVw4EnYYbTDNG_Y1jXBfP3XW5qCHwSgooiNhQUQdoHXEd7NGFOgXw9S00SM6SFFr79CIUDJAT7Xe5SoIhbBMDJzmA9lXPMkrYtelGWercbMY804RS0A3tl7Olx7_9w91YYDx7a8r-KsXUuNOxbcOzsyEg8dOhWk_l03rbtx9CzhAJGlbu9BDJB20MMYR8Z_U7_26ZV0fpZwbHp2cWPXVbczMja14',
  contactMap:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDHJI24S-Ul8DHdoLxuLBWxE26dLT8cP5m8Mb2jiMGhqN74MRm5KQty38qRU7EkG17L9N5A4pkksCQQvaw0pZDhtPqQplnO4eVLzyxOzohIOs0zepWiu-RZydZzpm_Ou7KPMICG1akEsdzWN7M6PjCznsvlSBDUrGaPe8Iord_HKOA-rA82Atcxnjd-fV_5Xusnuo8d28b3I5orcIxyYcZL4jBpX73fsOeJcPEtcOjj',
};

export interface Estate {
  slug: string;
  name: string;
  location: string;
  filterLocation: 'epe' | 'shapati' | 'sangotedo' | 'ibeju-lekki';
  corridor: string;
  tagline: string;
  badgeText: string;
  badgeTone: 'primary' | 'gold';
  ecoHighlight: string;
  ecoIcon: string;
  titleStatus: string;
  startingPrice: number;
  startingLabel: string;
  executivePrice: number;
  executiveLabel: string;
  plotSizesLabel: string;
  filterSizes: string[];
  plotsLeft: number;
  surveyPlanNo: string;
  coordinates: string;
  gpsLabel: string;
  handover: string;
  image: string;
  homeImage: string;
  gallery: { image: string; label: string }[];
  mapImage: string;
  landmarks: { title: string; subtitle: string; time: string; icon: string }[];
}

export const ESTATES: Estate[] = [
  {
    slug: 'ibile-garden-city',
    name: 'Ibile Garden City',
    location: 'Ketu-Epe, Lagos',
    filterLocation: 'epe',
    corridor: 'Ketu-Epe Corridor, Lagos State',
    tagline:
      'A regenerative, planned sanctuary on 100% dry table land. Mastercrafted for investors seeking solid capital preservation, uncompromised legal clarity, and sovereign green infrastructure.',
    badgeText: 'Available',
    badgeTone: 'primary',
    ecoHighlight: 'Solar & Green Belt',
    ecoIcon: 'eco',
    titleStatus: 'Freehold & Registered Survey',
    startingPrice: 3500000,
    startingLabel: 'Starter Residential (300 sqm)',
    executivePrice: 5500000,
    executiveLabel: 'Executive Plot (500 sqm)',
    plotSizesLabel: '300 sqm / 500 sqm',
    filterSizes: ['300sqm', '500sqm'],
    plotsLeft: 42,
    surveyPlanNo: 'OG/2841/2024/014',
    coordinates: '712394.120m N, 592819.340m E',
    gpsLabel: 'GPS: 6.5821° N, 3.9845° E (Ketu-Epe Axis)',
    handover: 'Q4 2025',
    image: IMAGES.ibileOffer,
    homeImage: IMAGES.ibileHome,
    gallery: [
      { image: IMAGES.ibileGatehouse, label: 'Security Gatehouse & Perimeter' },
      { image: IMAGES.ibilePavers, label: 'Permeable Road Infrastructure' },
      { image: IMAGES.ibileDryLand, label: '100% Dry Table Land (Zero Raft)' },
    ],
    mapImage: IMAGES.ibileMap,
    landmarks: [
      { title: 'Lekki International Airport', subtitle: 'Proposed passenger & cargo terminal', time: '18 Mins', icon: 'flight' },
      { title: 'Alaro City Industrial Zone', subtitle: 'Direct employment & commercial core', time: '12 Mins', icon: 'factory' },
      { title: 'Epe Resort & Spa', subtitle: 'Hospitality & weekend waterfront leisure', time: '8 Mins', icon: 'spa' },
      { title: 'Augustine & Pan-Atlantic University', subtitle: 'High-density student & faculty rental demand', time: '15 Mins', icon: 'school' },
    ],
  },
  {
    slug: 'gafford-estate-shapati',
    name: 'Gafford Estate Shapati',
    location: 'Shapati, Ibeju-Lekki, Lagos',
    filterLocation: 'shapati',
    corridor: 'Shapati, Lekki-Epe Expressway',
    tagline:
      'Prime Governor’s Consent land along the fast-appreciating Lekki-Epe corridor with permeable eco-interlocking driveways and immediate allocation readiness.',
    badgeText: 'Selling Fast',
    badgeTone: 'gold',
    ecoHighlight: 'Permeable Drainage',
    ecoIcon: 'water_drop',
    titleStatus: "Governor's Consent",
    startingPrice: 8000000,
    startingLabel: 'Starter Plot (300 sqm)',
    executivePrice: 13000000,
    executiveLabel: 'Executive Plot (500 sqm)',
    plotSizesLabel: '300 sqm / 500 sqm',
    filterSizes: ['300sqm', '500sqm'],
    plotsLeft: 18,
    surveyPlanNo: 'LS/2024/SHP/091',
    coordinates: '716802.450m N, 578120.110m E',
    gpsLabel: 'GPS: 6.4694° N, 3.7042° E (Shapati Axis)',
    handover: 'Q3 2025',
    image: IMAGES.gaffordOffer,
    homeImage: IMAGES.gaffordHome,
    gallery: [
      { image: IMAGES.gaffordOffer, label: 'Gated Community Entrance' },
      { image: IMAGES.ibilePavers, label: 'Permeable Eco Driveways' },
      { image: IMAGES.ibileDryLand, label: 'Cleared Dry Residential Plots' },
    ],
    mapImage: IMAGES.ibileMap,
    landmarks: [
      { title: 'Novare Mall Sangotedo', subtitle: 'Major retail & lifestyle hub', time: '10 Mins', icon: 'storefront' },
      { title: 'Lakowe Lakes Golf Resort', subtitle: 'Premier hospitality corridor', time: '6 Mins', icon: 'golf_course' },
      { title: 'Coscharis & Pan-Atlantic Hub', subtitle: 'Commercial & academic anchor', time: '14 Mins', icon: 'school' },
      { title: 'Lekki Free Trade Zone', subtitle: 'Deep sea port & industrial corridor', time: '22 Mins', icon: 'factory' },
    ],
  },
  {
    slug: 'solace-garden-estate',
    name: 'Solace Garden Estate',
    location: 'Sangotedo Corridor, Lagos',
    filterLocation: 'sangotedo',
    corridor: 'Sangotedo-Ibeju Greenbelt, Lagos',
    tagline:
      'Tranquil landscaped botanical parkway backed by verified excision and C of O in view, engineered with rainwater infiltration and a decentralized solar micro-grid.',
    badgeText: 'Available',
    badgeTone: 'primary',
    ecoHighlight: 'Rainwater & Solar Grid',
    ecoIcon: 'solar_power',
    titleStatus: 'C of O in View',
    startingPrice: 6500000,
    startingLabel: 'Starter Plot (300 sqm)',
    executivePrice: 10500000,
    executiveLabel: 'Executive Plot (500 sqm)',
    plotSizesLabel: '300 sqm / 500 sqm',
    filterSizes: ['300sqm', '500sqm'],
    plotsLeft: 27,
    surveyPlanNo: 'LS/2024/SNG/208',
    coordinates: '718411.880m N, 572940.610m E',
    gpsLabel: 'GPS: 6.4781° N, 3.6588° E (Sangotedo Corridor)',
    handover: 'Q4 2025',
    image: IMAGES.solaceOffer,
    homeImage: IMAGES.solaceHome,
    gallery: [
      { image: IMAGES.solaceOffer, label: 'Botanical Parkway & Solar Grid' },
      { image: IMAGES.ibileGatehouse, label: 'Biometric Security Gatehouse' },
      { image: IMAGES.ibileDryLand, label: 'Levelled & Beaconed Plots' },
    ],
    mapImage: IMAGES.ibileMap,
    landmarks: [
      { title: 'Skymall & Blenco Sangotedo', subtitle: 'Everyday retail & dining', time: '7 Mins', icon: 'storefront' },
      { title: 'Lagos Business School', subtitle: 'Executive & academic hub', time: '12 Mins', icon: 'school' },
      { title: 'Chevron / Lekki Conservation', subtitle: 'Eco-tourism & island link', time: '20 Mins', icon: 'park' },
      { title: 'Lekki Phase 1 Advisory Lounge', subtitle: 'Kaya headquarters', time: '28 Mins', icon: 'apartment' },
    ],
  },
  {
    slug: 'solace-city-bungalows-ii',
    name: 'Solace City Bungalows II',
    location: 'Ibeju-Lekki, Lagos',
    filterLocation: 'ibeju-lekki',
    corridor: 'Ibeju-Lekki Eco Residential Zone',
    tagline:
      'Turnkey 3-bedroom tropical eco-bungalows on 450 sqm plots with full Certificate of Occupancy, solar-ready pitched roofs, and biophilic front courtyards.',
    badgeText: 'Selling Fast',
    badgeTone: 'gold',
    ecoHighlight: 'Solar-Ready Roofs',
    ecoIcon: 'home_work',
    titleStatus: 'Certificate of Occupancy',
    startingPrice: 28000000,
    startingLabel: '3-Bed Eco-Bungalow (450 sqm)',
    executivePrice: 34000000,
    executiveLabel: 'Corner Eco-Bungalow (550 sqm)',
    plotSizesLabel: '3-Bed Eco-Bungalow (450 sqm)',
    filterSizes: ['bungalow'],
    plotsLeft: 9,
    surveyPlanNo: 'CO/2024/IBJ/442',
    coordinates: '713904.220m N, 588140.090m E',
    gpsLabel: 'GPS: 6.4582° N, 3.7921° E (Ibeju-Lekki)',
    handover: 'Q1 2026',
    image: IMAGES.solaceBungalows,
    homeImage: IMAGES.solaceBungalows,
    gallery: [
      { image: IMAGES.solaceBungalows, label: '3-Bed Eco-Bungalow Exterior' },
      { image: IMAGES.ibileGatehouse, label: 'Solar-Powered Gatehouse' },
      { image: IMAGES.ibilePavers, label: 'Permeable Courtyard Driveways' },
    ],
    mapImage: IMAGES.ibileMap,
    landmarks: [
      { title: 'Dangote & Lekki Deep Sea Port', subtitle: 'Global trade & logistics growth', time: '16 Mins', icon: 'factory' },
      { title: 'Eleko Beach & Eco Resorts', subtitle: 'Coastal leisure corridor', time: '9 Mins', icon: 'spa' },
      { title: 'Proposed Lekki Int’l Airport', subtitle: 'Aviation & commercial hub', time: '14 Mins', icon: 'flight' },
      { title: 'Pan-Atlantic University', subtitle: 'Academic & rental corridor', time: '11 Mins', icon: 'school' },
    ],
  },
];

export const SAFETY_CHECKLIST_ITEMS = [
  {
    id: 'charting',
    title: 'Charting at Alausa Land Registry',
    redFlag: 'Red flag: Seller refuses to share the survey plan coordinates for independent government charting.',
    defaultChecked: true,
  },
  {
    id: 'acquisition',
    title: 'Free from Government Acquisition & Drainage Setbacks',
    redFlag: 'Red flag: Suspiciously cheap plots near waterways or unverified “committed” zones.',
    defaultChecked: true,
  },
  {
    id: 'root-title',
    title: 'Verified Root of Title (C of O, Governor’s Consent, or Excision)',
    redFlag: 'Red flag: “Family receipt only” without a registered survey or gazette number.',
    defaultChecked: false,
  },
  {
    id: 'all-inclusive',
    title: 'Transparent All-Inclusive Pricing (Survey, Deed & Development)',
    redFlag: 'Red flag: Hidden statutory fees revealed only after your initial deposit is paid.',
    defaultChecked: false,
  },
  {
    id: 'dry-season',
    title: 'Physical Inspection & Dry-Season Topography Check',
    redFlag: 'Red flag: Pressure to pay “before promo ends tonight” without seeing the land live.',
    defaultChecked: false,
  },
];

export const TEAM_SPECIALISTS = [
  {
    name: 'Barrister Lukman Adeleke',
    role: 'Head of Conveyancing & Due Diligence',
    badge: '14+ Yrs Alausa Registry',
    badgeIcon: 'balance',
    bio: "Former state cadastral legal researcher. Directs deep investigations at Alausa Land Registry, Governor's Consent verification, and Gazette excision validation.",
    credential: 'NBA Verified',
    location: 'Lagos Bar',
    image: IMAGES.teamLukman,
  },
  {
    name: 'Surv. Nkemdilim Okoro, mnis',
    role: 'Chief Cadastral Surveyor',
    badge: 'SURCON Registered',
    badgeIcon: 'explore',
    bio: 'Oversees beacon placement, coordinates verification with the Lagos State Surveyor General office, and drone topographical watershed mapping.',
    credential: 'MNIS Certified',
    location: 'SURCON #1492',
    image: IMAGES.teamNkemdilim,
  },
  {
    name: 'Bisi Olawale, Esq.',
    role: 'Diaspora Advisory & Escrow Lead',
    badge: 'Diaspora Protection',
    badgeIcon: 'flight_takeoff',
    bio: 'Manages remote Power of Attorney attestations, foreign bank transfer covenants, and secure DHL tracked conveyancing for buyers in the UK, US, and Canada.',
    credential: 'Escrow Custody',
    location: 'Diaspora Desk',
    image: IMAGES.teamBisi,
  },
  {
    name: 'Tolani Makinde',
    role: 'Client Concierge & Onboarding',
    badge: 'Buyer Care & Cohorts',
    badgeIcon: 'favorite',
    bio: 'Champions first-time landowners and Women Land Banking syndicates. Coordinates physical and live virtual drone site inspections across all estates.',
    credential: 'First-Time Guide',
    location: 'Lekki HQ',
    image: IMAGES.teamTolani,
  },
];

export const BOOK_CHAPTERS = [
  {
    num: '01',
    title: 'The Lagos Land Mindset',
    summary: 'Why cheap land is often the most expensive mistake—and how to spot real value.',
  },
  {
    num: '02',
    title: 'Decoding Land Titles',
    summary: 'C of O, Governor’s Consent, Gazette, and Excision explained in plain English.',
  },
  {
    num: '03',
    title: 'The Alausa Verification Blueprint',
    summary: 'Step-by-step guide to charting coordinates at the Lagos State Land Registry.',
  },
  {
    num: '04',
    title: 'Corridors of Growth',
    summary: 'Evaluating Ibeju-Lekki, Epe, Sangotedo, and Lekki Phase 1 for ROI vs. timeline.',
  },
  {
    num: '05',
    title: 'Buying Safely from the Diaspora',
    summary: 'Power of Attorney, virtual inspections, and vetting representatives abroad.',
  },
  {
    num: '06',
    title: 'Hidden Fees & Statutory Charges',
    summary: 'Budgeting accurately for Survey, Deed of Assignment, and Development Levies.',
  },
  {
    num: '07',
    title: 'Omo-Onile & Dispute Prevention',
    summary: 'Legal safeguards and physical possession strategies that protect your plot.',
  },
  {
    num: '08',
    title: 'Eco-Conscious Land Banking',
    summary: 'Assessing flood plains, drainage topography, and sustainable estate planning.',
  },
  {
    num: '09',
    title: 'Payment Plans & Financing',
    summary: 'Structuring 6-to-12 month installments without falling into default traps.',
  },
  {
    num: '10',
    title: 'From Allocation to Resale or Development',
    summary: 'Perfecting your title, fencing, and timing your exit for maximum capital appreciation.',
  },
];

export interface VideoStory {
  id: string;
  estate: string;
  duration: string;
  badge: string;
  quote: string;
  summary: string;
  author: string;
  allocated: string;
  categories: string[];
  image: string;
  transcript: string[];
}

export const VIDEO_STORIES: VideoStory[] = [
  {
    id: 'babatunde-funke',
    estate: 'Ibile Garden City',
    duration: '4:12 mins',
    badge: 'Diaspora Buyer · London, UK',
    quote: '“How we bought 2 plots in Ibile Garden City without leaving London until deed handover.”',
    summary:
      'Dr. Babatunde and Funke appointed an independent surveyor to chart beacons at Alausa. Everything matched down to the millimeter.',
    author: 'Dr. Babatunde & Funke A.',
    allocated: 'Allocated Nov 2024',
    categories: ['diaspora', 'video'],
    image: IMAGES.testimonialVideo1,
    transcript: [
      '00:00 — Receiving the red-copy survey coordinates OG/2841/2024/014 from Kaya Legal Desk.',
      '01:24 — Engaging our independent Lagos surveyor to verify at Alausa Land Registry.',
      '02:45 — Watching our live unedited WhatsApp beacon mounting session from London.',
      '03:50 — Unboxing our sealed Deed of Assignment delivered via tracked DHL.',
    ],
  },
  {
    id: 'amina-b',
    estate: 'Gafford Estate, Shapati',
    duration: '3:45 mins',
    badge: 'First-Time Landowner · Lagos',
    quote: '“As a solo woman buyer, Kaya gave me the legal peace of mind no other agency offered.”',
    summary:
      'Amina documented her full acquisition timeline, from the 12-month zero-interest payment spread to receiving her sealed Certificate of Ownership files.',
    author: 'Amina B., FinTech Lead',
    allocated: 'Allocated Jan 2025',
    categories: ['women', 'first-time', 'video'],
    image: IMAGES.testimonialVideo2,
    transcript: [
      '00:00 — First consultation with Tolani on Women Land Banking cohorts.',
      '01:15 — Inspecting dry-season soil topography in Shapati with zero sales pressure.',
      '02:30 — Structuring the 12-month payment schedule with transparent statutory costs.',
      '03:20 — Standing beside concrete beacons on allocation day.',
    ],
  },
  {
    id: 'emeka-o',
    estate: 'Solace Garden Estate',
    duration: '5:10 mins',
    badge: 'Multi-Plot Investor · Dallas, TX',
    quote: '“Chartered survey coordinates checked at Alausa. True dry land, no sand-filling required.”',
    summary:
      'Engr. Emeka acquired 4 commercial plots for warehousing. He breaks down the soil topography report and zero developmental levy guarantee.',
    author: 'Engr. Emeka O., Infrastructure Specialist',
    allocated: 'Allocated Aug 2024',
    categories: ['diaspora', 'multi-plot', 'video'],
    image: IMAGES.testimonialVideo3,
    transcript: [
      '00:00 — Reviewing geotechnical soil logs and elevation contours for 4 commercial plots.',
      '01:55 — Confirming zero agricultural zone or drainage setback overlap at Alausa.',
      '03:30 — Signing the corporate indemnity deed protecting against indigenous claims.',
      '04:45 — Final physical handover and perimeter fencing walkthrough.',
    ],
  },
];

export interface WrittenTestimonial {
  id: string;
  title: string;
  body: string;
  author: string;
  initials: string;
  meta: string;
  tag: string;
  categories: string[];
  avatarBg: string;
}

export const INITIAL_WRITTEN_TESTIMONIALS: WrittenTestimonial[] = [
  {
    id: 'tunde-bakare',
    title: '“I lost ₦7M to a scam in 2021. Kaya restored my faith in Lagos property.”',
    body: 'When living in Manchester, you are terrified of sending money home for land. Kaya’s team walked me through the official search report, sent live drone footage with my name staked on the beacon, and DHL’d the registered deed. No family middleman needed.',
    author: 'Tunde Bakare',
    initials: 'TB',
    meta: 'Diaspora Buyer · Manchester, UK · Ibile City',
    tag: 'Govt Consent',
    categories: ['diaspora'],
    avatarBg: 'bg-primary text-on-primary',
  },
  {
    id: 'chioma-eberechi',
    title: '“Zero harassment from local youths during our perimeter fencing.”',
    body: 'Everyone warned me that as a single woman building in Epe/Ibeju Lekki, thugs would demand hundreds of thousands for foundation and roofing. Kaya estates are fully master-planned with gated estate security. We started our fence with complete tranquility.',
    author: 'Chioma Eberechi',
    initials: 'CE',
    meta: 'First-Time Buyer · Lekki Phase 1 · Gafford Park',
    tag: 'C of O Verified',
    categories: ['first-time', 'women'],
    avatarBg: 'bg-secondary text-on-secondary',
  },
  {
    id: 'kayode-alimi',
    title: '“My legal team spent 3 weeks auditing their records. Clean title.”',
    body: 'As an institutional investor acquiring 6 plots for land-banking, due diligence is non-negotiable. Kaya provided the exact survey plan coordinate file, excision gazette numbers, and root of title within 2 hours of our initial meeting. Rare professional excellence in Lagos.',
    author: 'Barrister Kayode Alimi',
    initials: 'KA',
    meta: 'Multi-Plot Investor · Victoria Island · Solace Garden',
    tag: 'Gazette / Excision',
    categories: ['multi-plot'],
    avatarBg: 'bg-primary-container text-on-primary-container',
  },
  {
    id: 'femi-stephanie',
    title: '“The video inspection updates gave my wife and me total peace.”',
    body: "Every stage was documented: clearing, boundary demarcation, road grading, and beacon mounting. The WhatsApp advisory channel kept us in the loop across different time zones. We couldn't have asked for a smoother experience from Calgary.",
    author: 'Femi & Stephanie Oshodi',
    initials: 'FO',
    meta: 'Diaspora Buyers · Calgary, Canada · Ibile City',
    tag: 'Freehold / Registered',
    categories: ['diaspora'],
    avatarBg: 'bg-secondary-fixed text-on-secondary-fixed',
  },
  {
    id: 'jamila-mohammed',
    title: '“Their education-first approach gave me clarity on land zoning laws.”',
    body: "Before reading Kaya's masterclass guide and talking to their advisor, I didn't know the difference between committed acquisition and government excision. They genuinely care about educating you before you make a payment.",
    author: 'Hajia Jamila Mohammed',
    initials: 'HJ',
    meta: 'Woman Wealth Builder · Abuja, FCT · Gafford Estate',
    tag: 'Deed Issued',
    categories: ['women', 'first-time'],
    avatarBg: 'bg-primary text-on-primary',
  },
  {
    id: 'olawale-dan-cooker',
    title: '“No unexpected development levy after closing. Total financial honesty.”',
    body: 'Other companies quote low entry prices and then demand millions in ‘survey charges’, ‘legal documentation’, and ‘development levies’ later. Kaya gave an all-inclusive breakdown upfront. What you see is what you pay.',
    author: 'Olawale Dan-Cooker',
    initials: 'OD',
    meta: 'Commercial Investor · Ikeja, Lagos · Solace Garden',
    tag: 'Instant Allocation',
    categories: ['multi-plot', 'first-time'],
    avatarBg: 'bg-tertiary-container text-on-tertiary',
  },
];
