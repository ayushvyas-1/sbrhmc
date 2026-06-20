// Content sourced from the client's "Website" brief document, cleaned up
// from all-caps source copy into sentence case for presentation. Edit this
// file to change any copy on the site — components just render this data.

export const COMPANY = {
  name: 'Shree Brhm Corporation',
  shortName: 'SHREE BRHM',
  tagline: 'Precision-engineered rollers, built to run.',
  intro:
    'Shree Brhm Corporation was rolled out with a clear vision: to help industry keep moving. With more than twenty years of experience in the development, production and finishing of rollers, we have proven to be a competent and innovative partner across industrial sectors — delivering cutting-edge solutions in rubber, polyurethane and composite materials.',
  introSecondary:
    'We offer a comprehensive range of roller services, including roller maintenance, repair and optimization — backed by deep expertise and genuine convenience for the plants that depend on us.',
  phones: ['+91-9428219937', '+91-9712919937', '+91-9173921162'],
  address:
    '17/18/19 Express Industrial Park, Near Pirana Gate, B/H IOC Petrol Pump, Ode Kamod, S P Ring Road, Ahmedabad 382425',
  email: 'info@shreebrhmcorporation.com',
}

export const STATS = [
  { value: 20, suffix: '+', label: 'Years of expertise' },
  { value: 5500, suffix: 'mm', label: 'Max rubber covering length' },
  { value: 6500, suffix: 'mm', label: 'Max grinding length' },
  { value: 1200, suffix: 'mm', label: 'Max grinding diameter' },
]

export const CAPABILITIES = [
  {
    title: 'High-performance roll covers',
    desc: 'Coverings engineered for sustained, demanding industrial duty cycles.',
  },
  {
    title: 'Longer maintenance intervals',
    desc: 'Compounds and finishes built to extend time between service stops.',
  },
  {
    title: 'Experienced staff',
    desc: 'Decades of combined hands-on roller engineering on our shop floor.',
  },
  {
    title: 'Modern technology',
    desc: 'CNC grinding, dynamic balancing and NDT testing under one roof.',
  },
  {
    title: 'New roll cover analysis',
    desc: 'We analyze and design roll cover specifications matched to your line.',
  },
  {
    title: 'New core design',
    desc: 'Engineering new cores from the ground up for your application.',
  },
  {
    title: 'Finished roller inspection',
    desc: 'Every roller is inspected before it leaves the workshop floor.',
  },
]

export const PRODUCTS = [
  {
    id: 'rollers',
    title: 'Rubber rollers',
    image: '/images/roller-orange-conveyor.webp',
    summary:
      'A wide array of rubber rollers suited to your specific needs and applications, with a broad range of compounds for standout performance over time.',
    body:
      'Our rubber rollers are tailor-made with enhanced physical and chemical properties to adhere to standard industry norms. They are designed for original equipment manufacturers and end users across textile, paper, printing, steel, packaging and further industries.',
  },
  {
    id: 'coverings',
    title: 'Roller coverings',
    image: '/images/roller-cream-lathe-wide.webp',
    summary:
      'Advanced polymer compounds designed and manufactured by our on-site team under strict quality control.',
    body:
      'Whether creating a tailored compound to meet your specific requirement or matching an existing compound to improve performance, we work with you to ensure the finished covering does precisely what you need it to do.',
  },
  {
    id: 'bow-rollers',
    title: 'Bow rollers',
    image: '/images/roller-cream-bearing-closeup.webp',
    summary:
      'Built for continuous processing of fabrics, films and sheets — wrinkle removal, slit separation, slack-edge correction and uniform web tension.',
    body:
      'Available as rubber-cased bow rollers, stainless steel bow rollers, hard chrome plated bow rollers and Teflon-coated bow rollers for applications across textile, paper, steel and printing industries.',
  },
  {
    id: 'sleeves',
    title: 'Rubber sleeves',
    image: '/images/roller-coating-bearing-detail.webp',
    summary:
      'A unique range of elastic rubber and polyurethane mandrel sleeves, available in every surface finish and a wide thickness range.',
    body:
      'Our sleeves provide better shape stability and mechanical resistance, with outstanding expansion and shrinking behaviour, good resistance to protective oils and grease, and higher durability.',
  },
  {
    id: 'wheels',
    title: 'Wheels',
    image: '/images/roller-white-lathe-b.webp',
    summary: 'Rubber and polyurethane wheels manufactured for varied industrial needs.',
    body:
      'Built to the same material and finish standards as our roller range, sized and compounded to your application.',
  },
  {
    id: 'cores',
    title: 'Roller cores',
    image: '/images/roller-dark-journal-closeup.webp',
    summary:
      'Cores and cases are the foundational structure of any rubber roller — we help you develop new ones, on site.',
    body:
      'Our in-house capability in roller-structure manufacturing lets us understand your application needs and design better cores or cases for your engineering solution, using best-in-class technology.',
  },
  {
    id: 'metal-rollers',
    title: 'Metal rollers',
    image: '/images/roller-black-large-drum.webp',
    summary:
      'Custom-engineered metal rollers built for the rigorous demands of heavy-duty industrial processing.',
    body:
      'Manufactured from premium steel alloys, carbon steel and specialized metals, these rollers are built for maximum load capacity, structural rigidity and long-term rotational balance.',
  },
  {
    id: 'hard-chrome',
    title: 'Hard chrome plated rollers',
    image: '/images/roller-chrome-mirror-hero.webp',
    summary:
      'Engineered for exceptional durability and peak performance in demanding industrial environments.',
    body:
      'We apply a precise, high-density chromium layer to each roller, delivering superior resistance to wear, corrosion and abrasive materials. The ultra-hard finish reduces friction, prevents material build-up and extends machinery lifespan — ideal for printing, packaging, laminating, steel and paper industries, manufactured to strict dimensional tolerances.',
  },
]

export const SERVICES = [
  { code: 'SVC-01', title: 'Repairing & overhauling of rollers' },
  { code: 'SVC-02', title: 'Recovering of rollers' },
  { code: 'SVC-03', title: 'Dynamic balancing of rollers' },
  { code: 'SVC-04', title: 'NDT & ultrasonic testing services' },
  { code: 'SVC-05', title: 'Precision CNC grinding & cambering of rollers' },
  { code: 'SVC-06', title: 'Shaft rebuilding of rollers' },
  { code: 'SVC-07', title: 'Core repairing' },
]

export const INDUSTRIES = [
  {
    id: 'paper',
    title: 'Paper',
    image: '/images/roller-white-lathe-workshop-wide.webp',
    items: [
      'Size press rollers',
      'Metal bow rollers',
      'Stainless steel bow rollers',
      'Hard chrome plated bow rollers',
      'Rubber bow rollers',
      'Jumbo couch rollers',
      'Tambour rollers',
      'Ebonite felt rollers',
      'Guide rollers',
      'Wire return rollers',
    ],
  },
  {
    id: 'textile',
    title: 'Textile',
    image: '/images/roller-cream-lathe.webp',
    items: [
      'Rubber nip rollers',
      'Processing M/C rubber rollers',
      'Finishing M/C rubber rollers',
      'Printing M/C rubber roller',
      'Dyeing M/C nip rollers',
      'Rubber expander bow rollers',
      'Rubber sleeves',
      'Warping M/C rubber rollers',
      'Steel rollers',
      'PU wheels',
    ],
  },
  {
    id: 'steel',
    title: 'Steel',
    image: '/images/roller-black-large-drum.webp',
    items: [
      'Bridle rollers',
      'Applicator rollers',
      'Deflector rollers',
      'Squeegee rollers',
      'Spiral grooved rollers',
      'Contact rollers',
    ],
  },
  {
    id: 'printing-packaging',
    title: 'Printing & packaging',
    image: '/images/roller-orange-warehouse.webp',
    items: [
      'Ink rollers',
      'Transfer rollers',
      'Infeed rollers',
      'Web guide rollers',
      'Corona treatment rollers',
      'Laminating rollers',
      'Cooling rollers',
      'Chilling drum rollers',
      'Mirror finished rollers',
    ],
  },
]

export const OTHER_INDUSTRIES_TEXT =
  'Beyond standard sectors, we engineer high-performance industrial rollers tailored for the rapidly growing food processing, e-commerce logistics, plastics, mining and infrastructure industries. Designed to withstand extreme tropical temperatures and heavy continuous workloads, our rollers serve as reliable, cost-effective alternatives to expensive imported components — international-quality precision with the turnaround and local support Indian businesses need to keep production lines running.'

export const COMPOUNDS = [
  { code: 'NBR', name: 'Nitrile / Nitrile-PVC', note: 'Printing applications, hydrophilic to FDA 177.2600 compliant grades, excellent mechanical durability.' },
  { code: 'EPDM', name: 'EPDM', note: 'Printing & plate processing, strong UV and temperature resistance, laser engravable, conductive grades available.' },
  { code: 'CR', name: 'Neoprene', note: 'Excellent mechanical durability, used mainly for mechanical handling.' },
  { code: 'CSM', name: 'Hypalon', note: 'Steel industry handling, excellent high-temperature performance, acid and alkali resistance.' },
  { code: 'XNBR', name: 'XNBR', note: 'Laser engravable, excellent mechanical durability for handling applications.' },
  { code: 'HNBR', name: 'HNBR', note: 'Broad mechanical and chemical performance plus high-temperature resistance.' },
  { code: 'NR', name: 'Natural Rubber', note: 'Excellent durability for handling, including offshore pipe and cable-laying tensioner pads.' },
  { code: 'Q', name: 'Silicone', note: 'High-temperature resistance, low friction, excellent release; thermally conductive grades available.' },
  { code: 'PU', name: 'Polyurethane', note: 'A range of hardnesses, excellent durability, can be cast into complex profiles.' },
]

export const COMPOUND_TAGS = ['NBR', 'SBR', 'NR', 'EPDM', 'VITON (FKM)', 'HYPALON (CFSM)', 'POLYURETHANE', 'COMPOSITE']

export const CAPACITY = [
  { label: 'Rubber covering capacity', value: 'Up to 5500 mm length', sub: 'and 1000 mm diameter' },
  { label: 'Grinding capacity', value: 'Up to 6500 mm length', sub: 'and 1200 mm diameter' },
]

export const MISSION = {
  mission:
    'To keep our customers\u2019 production lines running without interruption — engineering rollers and roll coverings that outlast their service intervals, and standing behind every roller we build with fast, on-site support.',
  vision:
    'To be the roller partner Indian industry turns to first: matching international precision with local turnaround, so plants no longer have to choose between quality and lead time.',
}

export const GALLERY_IMAGES = [
  '/images/roller-pair-workshop.webp',
  '/images/rollers-floor-pair.webp',
  '/images/roller-coating-bearing-detail.webp',
  '/images/roller-orange-warehouse.webp',
  '/images/rollers-warehouse-stock.webp',
  '/images/roller-cream-finished-stand.webp',
  '/images/rollers-truck-delivery.webp',
]

export const NAV_LINKS = [
  { href: '#products', label: 'Products' },
  { href: '#services', label: 'Services' },
  { href: '#industries', label: 'Industries' },
  { href: '#compounds', label: 'Compounds' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
]
