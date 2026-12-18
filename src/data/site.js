// Central place for all site content — edit here to update every page.
// All content below comes from PK Tradings' own brochures, banners and site photos.

export const site = {
  name: 'PK Tradings',
  owner: 'Boby P Kuriakose',
  since: 2006,
  tagline: 'A complete waterproofing solution provider.',
  slogan: 'Quality Work. Lasting Protection.',
  intro:
    'Waterproofing applicators and construction-chemical dealers in Kothamangalam since 2006 — terraces, walls, basements, bathrooms, tanks, joints and cracks.',
  phone: '+91 94477 64490',
  phone2: '+91 97449 98206',
  whatsapp: '919447764490', // country code + number, no spaces or +
  whatsappMessage: 'Hello PK Tradings, I would like to know more about your waterproofing services and products.',
  email: 'pktradingsklm@gmail.com',
  address: 'XXV 299, Putheeckal Buildings, New MA College Road, Kothamangalam, Kerala 686691',
  mapQuery: 'Putheeckal Buildings, New MA College Road, Kothamangalam, Kerala 686691',
}

export const tel = (n) => `tel:${n.replace(/\s/g, '')}`

// WhatsApp chat link with a message already typed in (the default greeting unless one is given)
export const whatsappLink = (text = site.whatsappMessage) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`

export const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/products', label: 'Products' },
  { to: '/projects', label: 'Projects' },
  { to: '/about', label: 'About' },
  { to: '/faq', label: 'FAQ' },
  { to: '/contact', label: 'Contact' },
]

export const services = [
  {
    id: 'roof',
    icon: '🏠',
    image: '/images/terrace-coating.jpg',
    title: 'Terrace, Slope Roof & Sunshade',
    description: 'Crack-bridging, heat-reducing coatings for open terraces, sloped roofs and sunshades.',
    details:
      'Exposed surfaces like open terraces, slope roofs and sunshades take the full force of Kerala’s sun and monsoon. Constant heating and cooling causes cracks, the plaster starts to come away and loses its quality — and water finds its way in. We treat these surfaces with a cementitious acrylic coating or a single-component elastomeric acrylic coating, chosen to suit the surface.',
    extra:
      'These coatings bridge cracks up to 2 mm and reduce the surface temperature by 3°C to 6°C, so you notice a real difference in room temperature on the floor below.',
    areas: ['Open terraces', 'Slope roofs', 'Sunshades', 'Parapet tops'],
    benefits: [
      'Bridges hairline and fine cracks up to 2 mm',
      'Reduces surface temperature by 3°C – 6°C',
      'Stops plaster from cracking and peeling',
      'Protects against both sun and monsoon',
    ],
  },
  {
    id: 'wall',
    icon: '🏢',
    image: '/images/pk-team-detail.jpg',
    title: 'Exterior & Show Wall Coating',
    description: 'Weatherproof elastomeric coatings that keep rain out of outer walls and show walls.',
    details:
      'Outer walls and decorative show walls crack and absorb water over time from weather changes, leading to damp patches, peeling paint and damaged plaster inside. We apply exterior waterproof coatings — cementitious acrylic or single-component elastomeric acrylic systems — that flex with the wall and keep rain out.',
    extra:
      'As exterior coating experts and dealers of leading brands, we can recommend and apply the right exterior coating product for your building and budget.',
    areas: ['Outer walls', 'Show walls', 'Compound walls', 'Parapet walls'],
    benefits: [
      'Blocks monsoon rain penetration',
      'Flexible, crack-bridging film',
      'Prevents damp patches and peeling paint inside',
      'Gives walls a fresh, uniform finish',
    ],
  },
  {
    id: 'crack',
    icon: '🛠️',
    image: '/images/joint-sealant.jpg',
    title: 'Expansion Joints & Crack Repair',
    description: 'Sealants, joint fillers, epoxy bonding and grouts for joints, cracks and coving.',
    details:
      'Expansion joints, extension joints, cracks, parapet coving and waste-water traps are the weakest points of any building, and the first places water gets in. We seal them with the right material for each job: flexible sealants, joint fillers, epoxy bonding agents and high-performance self-levelling grout.',
    extra:
      'Treating these junctions properly keeps the whole building free from moisture and makes every other layer of waterproofing work as intended.',
    areas: ['Expansion joints', 'Extension joints', 'Structural cracks', 'Parapet coving', 'Waste-water traps'],
    benefits: [
      'Seals the most common leak points',
      'Flexible sealants that move with the joint',
      'Epoxy bonding for old-to-new concrete',
      'High-performance self-levelling grouts',
    ],
  },
  {
    id: 'basement',
    icon: '🧱',
    image: '/images/basement-coating.jpg',
    title: 'Basement, Retaining Wall & Plinth',
    description: 'Polymer and bituminous coatings that stop rising damp from the ground.',
    details:
      'Basements, cellars, retaining walls, plinth beams and outer walls pull moisture up from the soil by capillary action (rising dampness). This makes paint flake and walls stay damp. A waterproofing treatment at these points blocks moisture coming up from the ground.',
    extra:
      'This treatment is essential on flat land and sloping sites alike. We use a high-performance polymer or bituminous waterproofing coating.',
    areas: ['Basements & cellars', 'Retaining walls', 'Plinth beams', 'Foundations', 'Lower outer walls'],
    benefits: [
      'Stops rising damp by capillary action',
      'Prevents paint flaking on lower walls',
      'Protects foundations and plinth',
      'Suitable for flat and sloping sites',
    ],
  },
  {
    id: 'bathroom',
    icon: '🚿',
    image: '/images/slab-joint.jpg',
    title: 'Bathroom, Kitchen & Wet Areas',
    description: 'Under-tile protection for washrooms, toilets, kitchens and the mother slab.',
    details:
      'In washrooms, toilets and kitchens, water seeps through tile joints and around waste-water traps, wash basins and sinks, slowly damaging the concrete floor below. Waterproofing is essential to stop this water and protect the concrete slab.',
    extra:
      'Coating the mother slab of the building before plastering gives a life-long waterproofing system and prevents many leakage problems in the future. We use a two-component high-performance polymer elastomeric coating.',
    areas: ['Washrooms & toilets', 'Kitchens', 'Balconies', 'Mother slab (before plastering)'],
    benefits: [
      'Stops seepage through tile joints',
      'Seals around traps, basins and sinks',
      'Protects the concrete slab below',
      'Life-long protection when done at the mother-slab stage',
    ],
  },
  {
    id: 'tank',
    icon: '💧',
    image: '/images/wet-area-coating.jpg',
    title: 'Water Tank & Swimming Pool',
    description: 'Two-component elastomeric linings for water tanks and swimming pools.',
    details:
      'Water tanks and swimming pools hold water under constant pressure, so any weakness in the concrete shows up as leaks, water loss and damp on surrounding walls. We line them with a two-component high-performance polymer elastomeric coating that keeps the water in and the structure sound.',
    extra:
      'We also supply specialised tank-coating products from trusted brands, so the right system can be used for overhead tanks, underground sumps and pools.',
    areas: ['Overhead tanks', 'Underground sumps', 'Swimming pools', 'Water features'],
    benefits: [
      'Stops leakage and water loss',
      'Protects the concrete structure',
      'Prevents damp on surrounding walls',
      'Branded tank-coating products',
    ],
  },
]

export const features = [
  { title: 'Free Guidance', text: 'Free guidance and information on the right waterproofing for your building.' },
  { title: 'Since 2006', text: 'Nearly two decades of waterproofing experience in and around Kothamangalam.' },
  { title: 'Trusted Brands', text: 'Dealers of Dr. Fixit, Sika, MYK Arment and BASF construction chemicals.' },
  { title: 'Apply & Supply', text: 'Expert application by our own team — or buy the products directly from us.' },
]

// Steps shown in the pinned scroll scene on the home page
export const storySteps = [
  {
    short: 'Leak',
    title: 'Water always finds a way in.',
    text: 'Sun, monsoon rain and rising damp slowly crack plaster and push moisture through terraces, walls, bathrooms and basements — causing stains and peeling paint.',
  },
  {
    short: 'Inspect',
    title: 'We find the real source.',
    text: 'We check the building to find exactly where water is getting in — joints, cracks, tile gaps or the ground — so we fix the cause, not just the stain.',
  },
  {
    short: 'Treat',
    title: 'The right system, layer by layer.',
    text: 'Surfaces are prepared and treated with branded coatings, sealants and grouts chosen for each part of your building.',
  },
  {
    short: 'Protect',
    title: 'A dry, cooler, stronger home.',
    text: 'Quality work, lasting protection — your building stays dry season after season.',
  },
]

export const marqueeItems = [
  'Terrace Waterproofing',
  'Exterior Coating',
  'Expansion Joints',
  'Basement Treatment',
  'Bathroom Leak Fix',
  'Water Tank Lining',
]

export const stats = [
  { value: '20+', label: 'Years of experience' },
  { value: '4', label: 'Leading brands supplied' },
  { value: '7', label: 'Product ranges available' },
]

// Official brand logos (Sika and BASF as vector files, Dr. Fixit from Pidilite, MYK Arment from mykarment.com)
export const brands = [
  { name: 'Dr. Fixit', logo: '/images/brands/dr-fixit.png', w: 559, h: 321 },
  { name: 'Sika', logo: '/images/brands/sika.svg', w: 93, h: 80 },
  { name: 'MYK Arment', logo: '/images/brands/myk-arment.png', w: 900, h: 270 },
  { name: 'BASF', logo: '/images/brands/basf.svg', w: 213, h: 77 },
]

export const productRanges = [
  { icon: '🛡️', title: 'Waterproofing Products', text: 'Roof, wall, basement, bathroom and tank waterproofing systems.' },
  { icon: '🎨', title: 'Exterior Coating Products', text: 'Weatherproof and elastomeric coatings for outer walls.' },
  { icon: '🧴', title: 'Sealants', text: 'Joint sealants for expansion joints, cracks and fixtures.' },
  { icon: '🧱', title: 'Flooring Products', text: 'Floor treatments, epoxy bonding agents and screeds.' },
  { icon: '⚗️', title: 'Concrete Admixtures', text: 'Integral waterproofing and performance admixtures for concrete.' },
  { icon: '🔲', title: 'Tile Fixing Products', text: 'Tile adhesives for floors, walls and wet areas.' },
  { icon: '🪣', title: 'Grouts', text: 'Tile grouts and high-performance self-levelling grouts.' },
]

export const projects = [
  {
    id: 1,
    image: '/images/project-terrace-1.jpg',
    title: 'Commercial terrace waterproofing',
    text: 'Our team applying a white waterproof coating across a large commercial rooftop with rollers.',
  },
  {
    id: 2,
    image: '/images/project-terrace-2.jpg',
    title: 'Edge and skylight detailing',
    text: 'Corners and the skylight upstand are treated by hand before the main coat, so the junctions don’t leak.',
  },
]

export const faqs = [
  {
    q: 'Which parts of a house need waterproofing?',
    a: 'Moisture can get in almost anywhere from the foundation up to the roof: the exposed roof, roof garden, roof under screed, balconies and gutters, bathrooms, swimming pools, foundation and basement, floors and walls, and around grouts and repairs. It is best to plan for these areas while the house is being built.',
  },
  {
    q: 'What do you use to waterproof an open terrace?',
    a: 'A cementitious acrylic coating or a single-component elastomeric acrylic coating, depending on the surface. These bridge cracks up to 2 mm and also reduce the surface temperature by 3°C to 6°C, which makes the rooms below noticeably cooler.',
  },
  {
    q: 'Why do the lower parts of my walls stay damp and the paint flakes off?',
    a: 'This is usually rising damp — moisture pulled up from the soil by capillary action into basements, retaining walls, plinth beams and outer walls. A high-performance polymer or bituminous waterproofing coating at these points blocks it.',
  },
  {
    q: 'When is the best time to waterproof bathrooms and the mother slab?',
    a: 'During construction. Coating the mother slab before plastering, with a two-component high-performance polymer elastomeric coating, gives life-long protection and prevents many future leakage problems. Existing bathrooms can also be treated.',
  },
  {
    q: 'How do you fix leaks at joints and cracks?',
    a: 'Expansion joints, extension joints, cracks, parapet coving and waste-water traps are sealed with sealants, joint fillers, epoxy bonding agents or high-performance self-levelling grout, depending on the joint.',
  },
  {
    q: 'Do you sell waterproofing products too?',
    a: 'Yes. Along with application, we sell waterproofing, exterior coating, sealant, flooring, concrete admixture, tile-fixing and grout products. We are dealers for Dr. Fixit, Sika, MYK Arment and BASF, and also deal in cement and bricks.',
  },
  {
    q: 'Do you charge for advice?',
    a: 'No. We offer free guidance and information — call 944 776 4490 and tell us about your problem or your building plan.',
  },
]
