/** Site copy, drawn from the corporate profile and appointments register in /docs. */

export type ProductId = 'drink' | 'family' | 'cup';
export type Flavour = 'plain' | 'vanilla' | 'strawberry';

export interface Product {
  readonly id: ProductId;
  readonly name: string;
  readonly size: string;
  readonly summary: string;
}

export interface Officer {
  readonly name: string;
  readonly title: string;
  readonly remit: string;
}

export const PRODUCTS: readonly Product[] = [
  {
    id: 'drink',
    name: 'Cultured yoghurt drink',
    size: '250 ml',
    summary: 'A drinkable cultured yoghurt in a bottle made for one.',
  },
  {
    id: 'family',
    name: 'Family yoghurt',
    size: '500 ml',
    summary: 'Our larger format, for sharing at home or serving across a table.',
  },
  {
    id: 'cup',
    name: 'Yoghurt cup',
    size: 'Single serve',
    summary: 'One portion, in vanilla, strawberry or plain.',
  },
];

export const FLAVOURS: readonly { readonly id: Flavour; readonly name: string }[] = [
  { id: 'strawberry', name: 'Strawberry' },
  { id: 'vanilla', name: 'Vanilla' },
  { id: 'plain', name: 'Plain' },
];

export const CUSTOMER_TYPES: readonly string[] = [
  'Supermarkets',
  'Independent chilled retailers',
  'Hotels',
  'School caterers',
  'Distributors',
];

export const REGIONS: readonly string[] = ['Greater Accra', 'Eastern Region', 'Central Region'];

export const VALUES: readonly { readonly name: string; readonly meaning: string }[] = [
  { name: 'Product responsibility', meaning: 'Every quality concern is treated seriously.' },
  { name: 'Honesty', meaning: 'We separate what we aim for from what we have verified.' },
  { name: 'Teamwork', meaning: 'What one department knows may matter to another, so we share it.' },
  { name: 'Learning', meaning: 'Building our people matters as much as winning new customers.' },
  { name: 'Respect', meaning: 'For colleagues, for partners and for the people who eat our food.' },
];

export const OFFICERS: readonly Officer[] = [
  {
    name: 'Zachariah Ocansey',
    title: 'Chief Executive Officer',
    remit: 'Sets overall direction and holds the leadership team to the company’s commitments.',
  },
  {
    name: 'Julius Awuku',
    title: 'Business Process Analyst',
    remit: 'Builds an evidence-based picture of how the company works.',
  },
  {
    name: 'Courtney Letsa',
    title: 'Production & Plant Operations Manager',
    remit: 'Looks after processing, packing and cold storage at the Tema plant.',
  },
  {
    name: 'Famous Venunye Atiley',
    title: 'Sales & Customer Relations Manager',
    remit: 'Brings customers’ needs and expectations into management decisions.',
  },
  {
    name: 'Benjamin Dwomoh',
    title: 'Finance & Controls Manager',
    remit: 'Stewards money, financial information and internal controls.',
  },
  {
    name: 'Emmanuel Lartey',
    title: 'Raw Materials & Supplier Relations Manager',
    remit: 'Manages ingredient, packaging, laboratory, refrigeration and transport partners.',
  },
  {
    name: 'Sedem Garr',
    title: 'Information Systems & Data Manager',
    remit: 'Keeps company information reliable and available to the people who need it.',
  },
  {
    name: 'Thompson Dotse Narteh',
    title: 'Food Quality & Regulatory Assurance Manager',
    remit: 'Champions food standards, risk awareness and regulatory responsibilities.',
  },
];

/** From the draft SIPOC. Provisional until process discovery confirms it. */
export const ORDER_STEPS: readonly { readonly name: string; readonly detail: string }[] = [
  { name: 'Order', detail: 'You tell us the products, pack sizes, quantities, date and place.' },
  { name: 'Check', detail: 'We check released stock and your account details.' },
  { name: 'Plan', detail: 'Stock is set aside and a chilled vehicle is assigned.' },
  { name: 'Load', detail: 'Your order is picked, packed and loaded under chilled conditions.' },
  { name: 'Deliver', detail: 'It travels on our own vehicle or a partner’s to your site.' },
  { name: 'Accept', detail: 'You check the goods and sign for them, and we raise the invoice.' },
];

/** Photographers whose Unsplash photos are in /public/images. */
export const PHOTO_CREDITS: readonly { readonly name: string; readonly url: string }[] = [
  { name: 'Micheile Henderson', url: 'https://unsplash.com/@micheile' },
  { name: 'Mila', url: 'https://unsplash.com/@imoflow_me' },
  { name: 'Febrian Zakaria', url: 'https://unsplash.com/@febrianzakaria' },
  { name: 'Eduardo Soares', url: 'https://unsplash.com/@eduschadesoares' },
  { name: 'Ifeoluwa B.', url: 'https://unsplash.com/@ife_' },
  { name: 'Pius Quainoo', url: 'https://unsplash.com/@pius2legit' },
  { name: 'Eiliv Aceron', url: 'https://unsplash.com/@shootdelicious' },
  { name: 'Dani Rendina', url: 'https://unsplash.com/@dani_r_photos' },
  { name: 'Bennet', url: 'https://unsplash.com/@b_schulze' },
  { name: 'Ninthgrid', url: 'https://unsplash.com/@ninthgrid_' },
];
